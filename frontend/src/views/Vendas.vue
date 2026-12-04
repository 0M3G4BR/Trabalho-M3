<template>
  <div class="card">
    <!-- cabeçalho com usuario logado -->
    <div style="display: flex; justify-content: space-between; align-items: center">
      <h2>Vendas</h2>
      <div>
        {{ usuario?.nome }} ({{ usuario?.papel }})
        <button @click="sair" style="margin-left: 10px">Sair</button>
      </div>
    </div>

    <!-- aparece quando o guard barrou o vendedor -->
    <p v-if="route.query.negado" class="aviso">Acesso negado: só o administrador pode ver os detalhes.</p>

    <!-- estados da tela -->
    <p v-if="carregando">Carregando...</p>
    <p v-else-if="erro" class="erro">{{ erro }}</p>
    <p v-else-if="vendas.length === 0">Nenhuma venda encontrada.</p>

    <table v-else>
      <thead>
        <tr>
          <th>#</th>
          <th>Cliente</th>
          <th>Valor</th>
          <th>Data</th>
          <th>Vendedor</th>
          <th v-if="ehAdmin"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="v in vendas" :key="v.id">
          <td>{{ v.id }}</td>
          <td>{{ v.cliente }}</td>
          <td>{{ formatarValor(v.valor) }}</td>
          <td>{{ formatarData(v.data) }}</td>
          <td>{{ v.vendedor_nome }}</td>
          <!-- link de detalhes so pro admin -->
          <td v-if="ehAdmin">
            <router-link :to="'/vendas/' + v.id">Detalhes</router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { apiGet } from '../api'
import { pegarUsuario, limparSessao } from '../sessao'

const router = useRouter()
const route = useRoute()

const usuario = pegarUsuario()
const ehAdmin = computed(() => usuario?.papel === 'admin')

const vendas = ref([])
const carregando = ref(true)
const erro = ref('')

onMounted(async () => {
  try {
    const { status, dados } = await apiGet('/vendas')
    if (status === 200) {
      vendas.value = dados
    } else if (status !== 401) {
      // 401 o api.js ja manda pro login
      erro.value = dados.erro || 'Erro ao carregar as vendas'
    }
  } catch (e) {
    erro.value = 'Não foi possível conectar ao servidor'
  } finally {
    carregando.value = false
  }
})

function sair() {
  limparSessao()
  router.push('/login')
}

// valor vem como texto do mysql ('1250.00'), por isso o Number
function formatarValor(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

// '2025-10-01' -> '01/10/2025'
function formatarData(data) {
  return data.split('-').reverse().join('/')
}
</script>
