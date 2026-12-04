// funções pra guardar/ler o login no localStorage

export function salvarSessao(token, usuario) {
  localStorage.setItem('token', token)
  localStorage.setItem('usuario', JSON.stringify(usuario))
}

export function pegarToken() {
  return localStorage.getItem('token')
}

export function pegarUsuario() {
  const u = localStorage.getItem('usuario')
  return u ? JSON.parse(u) : null
}

// usado no botao Sair e quando a api devolve 401
export function limparSessao() {
  localStorage.removeItem('token')
  localStorage.removeItem('usuario')
}
