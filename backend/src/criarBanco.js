// roda o sql/schema.sql (pra quem nao tem o mysql no terminal)
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function criar() {
  // aqui conecta sem database, pq ela ainda pode nao existir
  const conexao = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true
  });

  const sql = fs.readFileSync(path.join(__dirname, '..', 'sql', 'schema.sql'), 'utf8');
  await conexao.query(sql);
  await conexao.end();
  console.log('Banco e tabelas criados!');
}

criar().catch((err) => {
  console.error('Erro ao criar o banco:', err.message);
  process.exit(1);
});
