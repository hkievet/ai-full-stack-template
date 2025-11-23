import { pool } from '../db/connection';
import dotenv from 'dotenv';

dotenv.config();

async function resetDatabase() {
  try {
    console.log('Resetting database...');
    
    // Drop all tables (adjust based on your schema)
    // await pool.query('DROP TABLE IF EXISTS examples CASCADE');
    
    console.log('Database reset complete');
    await pool.end();
  } catch (error) {
    console.error('Error resetting database:', error);
    await pool.end();
    process.exit(1);
  }
}

resetDatabase();


