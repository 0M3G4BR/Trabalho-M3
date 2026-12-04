import { createRouter, createWebHistory } from 'vue-router'
import { pegarToken, pegarUsuario } from './sessao'

import Login from './views/Login.vue'
import Vendas from './views/Vendas.vue'
import DetalheVenda from './views/DetalheVenda.vue'

// regra de acesso fica no meta de cada rota
const routes = [
  { path: '/', redirect: '/vendas' },
  { path: '/login', component: Login, meta: { publica: true } },
  { path: '/vendas', component: Vendas, meta: { papeis: ['vendedor', 'admin'] } },
  { path: '/vendas/:id', component: DetalheVenda, meta: { papeis: ['admin'] } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// guarda de navegação (roda antes de trocar de tela)
router.beforeEach((to) => {
  if (to.meta.publica) return true

  // sem token -> login
  if (!pegarToken()) {
    return '/login'
  }

  // tem login mas o papel nao pode entrar nessa tela
  const usuario = pegarUsuario()
  if (to.meta.papeis && !to.meta.papeis.includes(usuario?.papel)) {
    return { path: '/vendas', query: { negado: '1' } }
  }

  return true
})

export default router
