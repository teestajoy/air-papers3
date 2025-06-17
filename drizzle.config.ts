import * as dotenv from 'dotenv';
import { defineConfig } from 'drizzle-kit';

// Load your custom env file
dotenv.config({ path: './d.env' });

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});

