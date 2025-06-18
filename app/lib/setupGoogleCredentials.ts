// lib/setupGoogleCredentials.ts
import fs from 'fs';
import path from 'path';

export function setupGoogleCredentials(): string {
  const json = process.env.GOOGLE_CREDENTIALS_JSON;
  if (!json) {
    throw new Error('GOOGLE_CREDENTIALS_JSON is not set');
  }

  const filePath = path.join('/tmp', 'google-credentials.json');
  fs.writeFileSync(filePath, json);
  process.env.GOOGLE_APPLICATION_CREDENTIALS = filePath;
  return filePath;
}
