import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env variable: ${name}`);
  return value;
}

export const ENV = {
  baseUrl: required('BASE_URL'),
  startPath: process.env.START_PATH ?? '/',
  username: required('APP_USERNAME'),
  password: required('APP_PASSWORD'),
};
