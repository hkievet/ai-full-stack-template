import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// Import your routes here
// import { exampleRouter } from './routes/example';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
// app.use('/api/example', exampleRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

