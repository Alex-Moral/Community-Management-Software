// db.js
const { Client } = require('pg');

const db = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'paper sailboat',
  port: 5432,
});

pool.connect().then(() => console.log('connected'));

module.exports = pool;

