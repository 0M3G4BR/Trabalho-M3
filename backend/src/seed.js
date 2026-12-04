// popula o banco com dados de teste
const bcrypt = require('bcryptjs');
const pool = require('./db');

async function seed() {
  // limpa tudo antes (vendas primeiro por causa da FK)
  await pool.query('DELETE FROM vendas');
  await pool.query('DELETE FROM usuarios');
  await pool.query('ALTER TABLE vendas AUTO_INCREMENT = 1');
  await pool.query('ALTER TABLE usuarios AUTO_INCREMENT = 1');

  const usuarios = [
    { nome: 'Administrador', email: 'admin@loja.com', senha: 'admin123', papel: 'admin' },
    { nome: 'Ana Souza', email: 'ana@loja.com', senha: 'ana123', papel: 'vendedor' },
    { nome: 'Bruno Lima', email: 'bruno@loja.com', senha: 'bruno123', papel: 'vendedor' }
  ];

  const ids = {};
  for (const u of usuarios) {
    // bcrypt ja gera o salt sozinho e guarda junto no hash (10 = custo)
    const hash = await bcrypt.hash(u.senha, 10);
    const [res] = await pool.query(
      'INSERT INTO usuarios (nome, email, senha_hash, papel) VALUES (?, ?, ?, ?)',
      [u.nome, u.email, hash, u.papel]
    );
    ids[u.email] = res.insertId;
  }

  const ana = ids['ana@loja.com'];
  const bruno = ids['bruno@loja.com'];

  // 10 vendas, 6 da ana e 4 do bruno
  const vendas = [
    ['Mercado Bom Preço', 1250.00, '2025-10-01', ana],
    ['Padaria Central', 340.50, '2025-10-03', ana],
    ['João Pereira', 89.90, '2025-10-05', bruno],
    ['Farmácia Vida', 2100.00, '2025-10-08', ana],
    ['Maria Oliveira', 450.00, '2025-10-10', bruno],
    ['Loja do Carlos', 780.25, '2025-10-12', ana],
    ['Restaurante Sabor', 1599.99, '2025-10-15', bruno],
    ['Pedro Santos', 120.00, '2025-10-18', ana],
    ['Escola Aprender', 3200.00, '2025-10-20', bruno],
    ['Academia Forte', 950.00, '2025-10-22', ana]
  ];

  for (const v of vendas) {
    await pool.query(
      'INSERT INTO vendas (cliente, valor, data, vendedor_id) VALUES (?, ?, ?, ?)',
      v
    );
  }

  console.log('Seed feito: 3 usuarios e 10 vendas');
  await pool.end();
}

seed().catch((err) => {
  console.error('Erro no seed:', err.message);
  process.exit(1);
});
