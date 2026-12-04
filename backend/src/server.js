require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const vendasRoutes = require('./routes/vendas');
const tratarErro = require('./middlewares/erro');

const app = express();

// cors liberado so pro front
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

// rotas
app.use('/api/auth', authRoutes);
app.use('/api/vendas', vendasRoutes);

// rota que nao existe
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// sempre por ultimo
// (no express 5 erro de funcao async ja cai aqui sozinho)
app.use(tratarErro);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
