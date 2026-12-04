// conexão com o mysql (pool reaproveita as conexões)
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true // devolve a data como texto '2025-10-01' e nao como Date
});

module.exports = pool;
