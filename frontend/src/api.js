import router from './router'
import { pegarToken, limparSessao } from './sessao'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// faz GET nas rotas protegidas mandando o token
export async function apiGet(caminho) {
  const resposta = await fetch(API_URL + caminho, {
    headers: { Authorization: 'Bearer ' + pegarToken() }
  })

  // sessão expirou ou token invalido -> volta pro login
  if (resposta.status === 401) {
    limparSessao()
    router.push('/login')
  }

  const dados = await resposta.json()
  // devolve o status junto pra tela decidir a mensagem (403, 404...)
  return { status: resposta.status, dados }
}

// login é separado pq o 401 aqui é so senha errada, nao sessao expirada
export async function login(email, senha) {
  const resposta = await fetch(API_URL + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha })
  })
  const dados = await resposta.json()
  return { status: resposta.status, dados }
}
