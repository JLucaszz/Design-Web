<script setup>
defineProps({
  nome: {
    type: String,
    required: true,
    validator: (valor) => ['bola', 'trofeu', 'luva', 'grafico'].includes(valor)
  }
})
</script>

<template>
  <svg
    class="simple-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="nome === 'bola'">
      <circle cx="12" cy="12" r="9" />
      <path d="m12 8.1 3.3 2.4-1.2 3.9h-4.2l-1.2-3.9L12 8.1Z" fill="currentColor" fill-opacity=".12" />
      <path d="M12 8.1V3m3.3 7.5 5.1-1.7m-6.3 5.6 3.2 5m-7.4-5-3.2 5m2-8.9L3.6 8.8" />
    </template>
    <template v-else-if="nome === 'trofeu'">
      <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5v2a3 3 0 0 0 3 3m8-5h3v2a3 3 0 0 1-3 3m-4 1.5V18m-4 3h8m-7-3h6v3H9v-3Z" />
    </template>
    <template v-else-if="nome === 'luva'">
      <path d="M7.5 20.5c-1.2-.5-2-1.7-2-3V10a1.5 1.5 0 0 1 3 0V6.5a1.5 1.5 0 0 1 3 0V5a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0V8a1.5 1.5 0 0 1 3 0v6.5c0 3.3-2.2 6-5.5 6H7.5Z" />
      <path d="M8.5 10v3m3-6v6m3-6v6m3-4v4" />
    </template>
    <template v-else>
      <path d="M4 19.5h16M6.5 16v-4m5 4V7m5 9V10" />
    </template>
  </svg>
</template>

<style scoped>
.simple-icon {
  display: block;
  width: 1em;
  height: 1em;
}
</style>
