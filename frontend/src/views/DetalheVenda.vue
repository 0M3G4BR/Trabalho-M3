<template>
  <div class="card">
    <router-link to="/vendas">&larr; Voltar</router-link>
    <h2>Detalhes da Venda</h2>

    <p v-if="carregando">Carregando...</p>
    <p v-else-if="erro" class="erro">{{ erro }}</p>

    <div v-else-if="venda">
      <h3>Venda #{{ venda.id }}</h3>
      <p><b>Cliente:</b> {{ venda.cliente }}</p>
      <p><b>Valor:</b> {{ Number(venda.valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}</p>
      <p><b>Data:</b> {{ venda.data.split('-').reverse().join('/') }}</p>

      <h3>Vendedor</h3>
      <p><b>Nome:</b> {{ venda.vendedor_nome }}</p>
      <p><b>E-mail:</b> {{ venda.vendedor_email }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { apiGet } from '../api'

const route = useRoute()

const venda = ref(null)
const carregando = ref(true)
const erro = ref('')

onMounted(async () => {
  // pega o :id da url
  const id = route.params.id

  try {
    const { status, dados } = await apiGet('/vendas/' + id)

    if (status === 200) {
      venda.value = dados
    } else if (status === 404) {
      erro.value = 'Venda não encontrada.'
    } else if (status === 403) {
      erro.value = 'Acesso negado.'
    } else if (status === 400) {
      erro.value = 'Id da venda inválido.'
    } else if (status !== 401) {
      erro.value = 'Erro ao carregar a venda.'
    }
  } catch (e) {
    erro.value = 'Não foi possível conectar ao servidor'
  } finally {
    carregando.value = false
  }
})
</script>
