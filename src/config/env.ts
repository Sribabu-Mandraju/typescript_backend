import { cleanEnv, str, port } from 'envalid';
import dotenv from 'dotenv';

dotenv.config();

export const env = cleanEnv(process.env, {
  MONGO_URI: str(),
  PORT: port({ default: 3000 }),
  JWT_SECRET: str({ default: 'secret' }),
});