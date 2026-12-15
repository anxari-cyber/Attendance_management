import { Pool } from 'pg';
let pool: Pool | undefined;
export function db() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is missing. Add it in the environment settings.');
  return pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 15000 });
}
export async function query<T extends import('pg').QueryResultRow = import('pg').QueryResultRow>(sql: string, values: unknown[] = []) {
  const p = db();
  try { return await p.query<T>(sql, values); }
  catch (err) {
    const code = (err as { code?: string }).code ?? '';
    if (!['ECONNRESET','ECONNREFUSED','ETIMEDOUT','57P03'].includes(code)) throw err;
    return p.query<T>(sql, values);
  }
}
