import * as fs from 'fs';
import * as path from 'path';
// Import your schemas here
// import { ExampleSchema, CreateExampleSchema, UpdateExampleSchema } from '../types/api';

// Generate TypeScript types for frontend
const generateTypes = () => {
  const outputDir = path.join(__dirname, '../../../frontend/src/types/generated');
  const outputFile = path.join(outputDir, 'api.ts');

  // Ensure directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const typeDefinitions = `// This file is auto-generated. Do not edit manually.
// Run 'npm run generate-types' in the backend directory to regenerate.

// Example Types - replace with your own
export type Example = {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
};

export type CreateExample = {
  name: string;
};

export type UpdateExample = {
  name?: string;
};

// API Error Type
export type ApiError = {
  error: string;
  message?: string;
};
`;

  fs.writeFileSync(outputFile, typeDefinitions, 'utf-8');
  console.log(`Types generated successfully: ${outputFile}`);
};

generateTypes();

