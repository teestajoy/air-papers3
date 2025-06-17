import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless'; // HTTP client

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);