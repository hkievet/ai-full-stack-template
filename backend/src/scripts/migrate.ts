import { pool } from '../db/connection';
import * as fs from 'fs';
import * as path from 'path';

async function runMigrations() {
  const migrationsDir = path.join(__dirname, '../../../database/migrations');
  const files = fs.readdirSync(migrationsDir).sort();

  for (const file of files) {
    if (!file.endsWith('.sql')) continue;

    console.log(`Running migration: ${file}`);
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8');
    await pool.query(sql);
    console.log(`Completed migration: ${file}`);
  }

  await pool.end();
  console.log('All migrations completed');
}

runMigrations().catch((error) => {
  console.error('Migration failed:', error);
  process.exit(1);
});

