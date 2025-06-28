// db.js
/*const { Client } = require('pg');

const db = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'Paper Sailboat16',
  port: 5432,
});

db.connect().then(() => console.log('connected'));

module.exports = db;*/

//import { createClient } from '@supabase/supabase-js';
const { createClient } = require('@supabase/supabase-js');

// Replace with your Supabase project URL and API key
const { supabaseUrl } = require('../config.json');
const { supabaseKey } = require('../config.json');
const db = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    const { err } = await db
    .from('member')
    .select('count', {count: 'exact', head: true });
    if (err) {
      console.log('supabase connection has failed', err);
      return false;
    }
    console.log('Supabase connection succeeded');
    return true;
  } catch(err) {
    console.log('supabase connection error: ', err.message);
    return false;
  }
}

module.exports = { db, testConnection };
