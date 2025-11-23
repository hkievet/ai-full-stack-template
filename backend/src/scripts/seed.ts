import { pool } from '../db/connection';
import dotenv from 'dotenv';

dotenv.config();

async function seed() {
  try {
    // Add your seed data here
    console.log('Seeding database...');

    // Example:
    // await pool.query(`
    //   INSERT INTO examples (name) VALUES
    //     ('Example 1'),
    //     ('Example 2')
    //   ON CONFLICT DO NOTHING
    // `);

    console.log('Seed data insertion complete');
    await pool.end();
  } catch (error) {
    console.error('Error seeding database:', error);
    await pool.end();
    process.exit(1);
  }
}

seed();

