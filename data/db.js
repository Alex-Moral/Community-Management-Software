// db.js
const { Client } = require('pg');

const db = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'PaperSailboat16',
  port: 5432,
});

db.connect().then(() => console.log('connected'));

module.exports = db;

