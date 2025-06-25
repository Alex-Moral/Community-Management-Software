const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'paper sailboat',
  port: 5432,
});

pool.connect()
  .then(() => console.log('✅ Connected!'))
  .catch(err => console.error('❌ Failed:', err.message));