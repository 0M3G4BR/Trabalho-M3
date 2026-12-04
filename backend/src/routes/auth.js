const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, senha } = req.body || {};

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Informe e-mail e senha' });
  }

  const [linhas] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
  const usuario = linhas[0];

  // mesma mensagem pros dois casos, pra nao entregar se o email existe
  if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
    return res.status(401).json({ erro: 'E-mail ou senha inválidos' });
  }

  // no token vai so o id e o papel, nada sensivel
  const token = jwt.sign(
    { id: usuario.id, papel: usuario.papel },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  // senha_hash nao vai na resposta
  res.json({
    token,
    usuario: { id: usuario.id, nome: usuario.nome, papel: usuario.papel }
  });
});

module.exports = router;
