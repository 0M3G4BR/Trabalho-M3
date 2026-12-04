<template>
  <div class="card" style="max-width: 350px; margin: auto">
    <h2>Login</h2>

    <form @submit.prevent="entrar">
      <label>E-mail</label>
      <input v-model="email" type="email" />

      <label>Senha</label>
      <input v-model="senha" type="password" />

      <p v-if="erro" class="erro">{{ erro }}</p>

      <button type="submit" :disabled="carregando">
        {{ carregando ? 'Entrando...' : 'Entrar' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../api'
import { salvarSessao } from '../sessao'

const router = useRouter()

const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)

async function entrar() {
  erro.value = ''

  // validação basica antes de mandar pra api
  if (!email.value || !senha.value) {
    erro.value = 'Preencha e-mail e senha'
    return
  }
  if (!email.value.includes('@')) {
    erro.value = 'E-mail inválido'
    return
  }

  carregando.value = true
  try {
    const { status, dados } = await login(email.value, senha.value)

    if (status === 200) {
      salvarSessao(dados.token, dados.usuario)
      router.push('/vendas')
    } else {
      // 401 (senha errada) ou 400
      erro.value = dados.erro
    }
  } catch (e) {
    erro.value = 'Não foi possível conectar ao servidor'
  } finally {
    carregando.value = false
  }
}
</script>
