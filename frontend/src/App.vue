<template>
  <div class="container">
    <router-view />
  </div>
</template>

<style>
/* estilo basico pra todas as telas */
body {
  font-family: Arial, sans-serif;
  background: #f2f4f7;
  margin: 0;
}

.container {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 16px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}

input {
  width: 100%;
  padding: 8px;
  margin: 4px 0 12px;
  box-sizing: border-box;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  text-align: left;
  padding: 8px;
  border-bottom: 1px solid #ddd;
}

.erro {
  color: #b91c1c;
}

.aviso {
  background: #fef3c7;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 12px;
}
</style>
