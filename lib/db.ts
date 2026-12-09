import postgres from 'postgres';

// Connects lazily on first query, so importing this never needs a database.
export const sql = postgres(process.env.DATABASE_URL ?? '', { max: 5, onnotice: () => {} });
