import { literal, nonEmpty, object, parse, pipe, string, union } from 'valibot';

const envSchema = object({
  DB_HOST: pipe(string(), nonEmpty('DB_HOST is required!')),
  NODE_ENV: union([literal('production'), literal('development')]),
});

export const env = parse(envSchema, Bun.env);
