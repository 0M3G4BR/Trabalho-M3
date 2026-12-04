// middleware de erro unico (tem que ter os 4 parametros pro express reconhecer)
function tratarErro(err, req, res, next) {
  // json mal formatado no body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido' });
  }

  // so mostra o erro de verdade no terminal, nunca pro cliente
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor' });
}

module.exports = tratarErro;
