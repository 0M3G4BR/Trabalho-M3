const express = require('express');
const pool = require('../db');
const { autenticar, exigirPapel } = require('../middlewares/auth');

const router = express.Router();

// todas as rotas daqui precisam de login
router.use(autenticar);

// GET /api/vendas
router.get('/', async (req, res) => {
  let sql = `SELECT v.id, v.cliente, v.valor, v.data, v.vendedor_id, u.nome AS vendedor_nome
             FROM vendas v
             JOIN usuarios u ON u.id = v.vendedor_id`;
  const params = [];

  // vendedor so ve as dele, o filtro é feito no banco
  if (req.usuario.papel === 'vendedor') {
    sql += ' WHERE v.vendedor_id = ?';
    params.push(req.usuario.id);
  }

  sql += ' ORDER BY v.data DESC';

  const [vendas] = await pool.query(sql, params);
  res.json(vendas);
});

// GET /api/vendas/:id  (so admin)
router.get('/:id', exigirPapel('admin'), async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ erro: 'Id inválido' });
  }

  const [linhas] = await pool.query(
    `SELECT v.id, v.cliente, v.valor, v.data,
            u.id AS vendedor_id, u.nome AS vendedor_nome, u.email AS vendedor_email
     FROM vendas v
     JOIN usuarios u ON u.id = v.vendedor_id
     WHERE v.id = ?`,
    [id]
  );

  if (linhas.length === 0) {
    return res.status(404).json({ erro: 'Venda não encontrada' });
  }

  res.json(linhas[0]);
});

module.exports = router;
