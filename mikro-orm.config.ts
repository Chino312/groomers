import { Options } from '@mikro-orm/core';

const config: Options = {
  dbName: process.env.DB_NAME!,
  user: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT!),
  entities: ['./entities'],
  migrations: {
    path: './migrations',  
  },
};

export default config;