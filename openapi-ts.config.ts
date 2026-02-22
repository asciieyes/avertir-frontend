import { configDotenv } from 'dotenv'
import { defineConfig } from '@hey-api/openapi-ts';

configDotenv()

export default defineConfig({
  input: process.env.AVERTIR_FRONTEND_API_URL + '/openapi.json',
  output: './src/lib/frontend-api-client',
});
