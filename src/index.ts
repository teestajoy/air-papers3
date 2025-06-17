import 'dotenv/config';
import { drizzle } from 'drizzle-orm/neon-http';
import { Storage } from '@google-cloud/storage';
import { neuralNuggets } from './db/schema';

const db = drizzle(process.env.DATABASE_URL!);
const bucketName = process.env.GCS_BUCKET_NAME!;
const storage = new Storage();

async function getAllSummaries() {
  const rows = await db.select().from(neuralNuggets);
  const summaries = [];

  for (const row of rows) {
    if (!row.summaryPath) continue;

    const file = storage.bucket(bucketName).file(row.summaryPath);
    try {
      const [contents] = await file.download();
      summaries.push({
        summaryPath: row.summaryPath,
        summaryText: contents.toString('utf-8'),
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('Failed to read ${row.summaryPath}:, errorMessage');
      summaries.push({
        summaryPath: row.summaryPath,
        summaryText: null,
        error: errorMessage,
      });
    }
  }

  return summaries;
}

// Call the function and log the results
getAllSummaries()
  .then(summaries => {
    console.log('Summaries fetched:', summaries);
  })
  .catch(err => {
    console.error('Error fetching summaries:', err);
  });