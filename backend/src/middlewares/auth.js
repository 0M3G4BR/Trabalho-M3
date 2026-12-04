const jwt = require('jsonwebtoken');

// confere o token do header Authorization: Bearer <token>
function autenticar(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ erro: 'Token não enviado' });
  }

  const token = header.split(' ')[1];

  try {
    // jwt.verify da erro se o token for invalido ou expirado
    const dados = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = dados; // { id, papel } fica disponivel pra rota
    next();
  } catch (err) {
    return res.status(401).json({ erro: 'Token inválido ou expirado' });
  }
}

// recebe os papeis que podem acessar, ex: exigirPapel('admin')
function exigirPapel(...papeis) {
  return (req, res, next) => {
    if (!papeis.includes(req.usuario.papel)) {
      return res.status(403).json({ erro: 'Acesso negado' });
    }
    next();
  };
}

module.exports = { autenticar, exigirPapel };
