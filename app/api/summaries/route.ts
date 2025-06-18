import { NextResponse } from 'next/server';
import { drizzle } from 'drizzle-orm/neon-http';
import { Storage } from '@google-cloud/storage';
import { neuralNuggets } from '@/src/db/schema';
import { marked } from 'marked';
import 'dotenv/config';

export const getGCPCredentials = () => {
  // for Vercel, use environment variables
  return process.env.GCP_PRIVATE_KEY
    ? {
        credentials: {
          client_email: process.env.GCP_SERVICE_ACCOUNT_EMAIL,
          private_key: process.env.GCP_PRIVATE_KEY,
        },
        projectId: process.env.GCP_PROJECT_ID,
      }
      // for local development, use gcloud CLI
    : {};
};

const db = drizzle(process.env.DATABASE_URL!);
const bucketName = process.env.GCS_BUCKET_NAME!;
const storage = new Storage(getGCPCredentials());

type Summary = {
  pdflink: string;
  summaryPath: string | null;
  title: string | null;
};

// 🔧 Clean and sanitize title
function cleanTitle(rawTitle: string | null): string {
  if (!rawTitle) return 'Untitled Paper';

  return rawTitle
    .replace(/^"|"$/g, '') // Remove surrounding double quotes
    .replace(/^\*\*Title:\*\*\s*/, '') // Remove '**Title:**' markdown if present
    .trim();
}

export async function GET() {
  try {
    const rows: Summary[] = await db.select({
      pdflink: neuralNuggets.pdflink,
      summaryPath: neuralNuggets.summaryPath,
      title: neuralNuggets.title,
    }).from(neuralNuggets);

    const summaries = [];

    for (const row of rows) {
      if (!row.summaryPath) continue;

      const file = storage.bucket(bucketName).file(row.summaryPath);
      try {
        const [contents] = await file.download();
        const markdownText = contents.toString('utf-8');
        const htmlContent = marked(markdownText);
        
        summaries.push({
          summaryPath: row.summaryPath,
          summaryText: htmlContent,
          title: cleanTitle(row.title),
        });
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        summaries.push({
          summaryPath: row.summaryPath,
          summaryText: null,
          error: errorMessage,
          title: cleanTitle(row.title),
        });
      }
    }

    return NextResponse.json(summaries);
  } catch (err) {
    return NextResponse.json(
      { error: `Failed to fetch summaries${err}` },
      { status: 500 }
    );
  }
} 