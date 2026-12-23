<script setup>
defineProps({ nome: { type: String, required: true } })
</script>

<template>
  <svg viewBox="0 0 24 24" class="icone" aria-hidden="true" fill="currentColor">
    <template v-if="nome === 'windows'"><path d="M3 3h8.4v8.4H3zM12.6 3H21v8.4h-8.4zM3 12.6h8.4V21H3zM12.6 12.6H21V21h-8.4z" /></template>
    <template v-else-if="nome === 'apple'"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C5.9 6.8 4.2 7.8 3.3 9.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.9-1.1-2.9-4.4zM13.8 4.9c.7-.9 1.2-2.1 1.1-3.3-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.2 1.1.1 2.3-.6 3-1.5z" /></template>
    <template v-else-if="nome === 'linux'"><path d="M12 2c-2.2 0-3.6 1.9-3.6 4.6 0 1.4.4 2.4-.3 3.7-.9 1.6-3 4-3 6.6 0 1 .4 1.6.9 2-.7.4-1.4 1-1.4 1.8 0 1 1.3 1.3 3 1.3 1.2 0 2-.4 2.6-.9.6.1 1.2.2 1.8.2s1.2-.1 1.8-.2c.6.5 1.4.9 2.6.9 1.7 0 3-.3 3-1.3 0-.8-.7-1.4-1.4-1.8.5-.4.9-1 .9-2 0-2.6-2.1-5-3-6.6-.7-1.3-.3-2.3-.3-3.7C15.6 3.9 14.2 2 12 2zm-1.6 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm3.2 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 9.2l1.6 1-1.6 1.1-1.6-1.1z" /></template>
    <template v-else-if="nome === 'android'"><path d="M17.6 9.5l1.8-3.2a.4.4 0 0 0-.7-.4l-1.9 3.2a11.4 11.4 0 0 0-9.6 0L5.3 5.9a.4.4 0 0 0-.7.4l1.8 3.2A10.7 10.7 0 0 0 1 18h22a10.7 10.7 0 0 0-5.4-8.5zM7 15.3a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm10 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z" /></template>
    <template v-else-if="nome === 'ios'"><path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v13h8V5zm4 14.2a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z" /></template>
    <template v-else-if="nome === 'baixar'"><path d="M11 3h2v9.6l3.3-3.3 1.4 1.4L12 16.4l-5.7-5.7 1.4-1.4 3.3 3.3zM4 18h16v2H4z" /></template>
    <template v-else-if="nome === 'play'"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.2-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z" /></template>
    <template v-else-if="nome === 'pausa'"><rect x="6.5" y="5" width="4" height="14" rx="1.2" /><rect x="13.5" y="5" width="4" height="14" rx="1.2" /></template>
    <template v-else-if="nome === 'reiniciar'"><path d="M12 5a7 7 0 1 1-6.6 9.3l1.9-.6A5 5 0 1 0 12 7v3L7.5 6 12 2z" /></template>
    <template v-else-if="nome === 'parar'"><rect x="6" y="6" width="12" height="12" rx="2" /></template>
    <template v-else-if="nome === 'mic'"><path d="M12 2a3.5 3.5 0 0 1 3.5 3.5v6a3.5 3.5 0 0 1-7 0v-6A3.5 3.5 0 0 1 12 2zm-6.5 9h2a4.5 4.5 0 0 0 9 0h2a6.5 6.5 0 0 1-5.5 6.4V21h-2v-3.6A6.5 6.5 0 0 1 5.5 11z" /></template>
    <template v-else-if="nome === 'fone'"><path d="M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h2v-8H5v-1a7 7 0 0 1 14 0v1h-3v8h2a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9z" /></template>
    <template v-else-if="nome === 'jogo'"><path d="M7 7h10a5 5 0 0 1 4.9 6l-.8 4.1a2.4 2.4 0 0 1-4.2 1L15 16H9l-1.9 2.1a2.4 2.4 0 0 1-4.2-1L2.1 13A5 5 0 0 1 7 7zm0 3v1.5H5.5v2H7V15h2v-1.5h1.5v-2H9V10zm8.5 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2.5 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" /></template>
    <template v-else-if="nome === 'live'"><path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6v2h3v2H7v-2h3v-2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm6 3v6l5-3z" /></template>
    <template v-else-if="nome === 'gravar'"><circle cx="12" cy="12" r="5" /><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16z" /></template>
    <template v-else-if="nome === 'pincel'"><path d="M20.7 3.3a1 1 0 0 1 0 1.4l-8.5 8.5-2.4-2.4 8.5-8.5a1 1 0 0 1 1.4 0zM8.6 12a3 3 0 0 1 3.4 3.4C11.6 18.4 8.4 21 3 21c1.6-1.6 1.6-3.2 1.6-4.4C4.6 14 6.4 12 8.6 12z" /></template>
    <template v-else-if="nome === 'grade'"><rect x="3" y="3" width="8" height="8" rx="2.2" /><rect x="13" y="3" width="8" height="8" rx="2.2" /><rect x="3" y="13" width="8" height="8" rx="2.2" /><rect x="13" y="13" width="8" height="8" rx="4" /></template>
    <template v-else-if="nome === 'raio'"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></template>
    <template v-else-if="nome === 'escudo'"><path d="M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5zm-1.2 13.6L7.4 12.2l1.4-1.4 2 2 4.4-4.4 1.4 1.4z" /></template>
    <template v-else-if="nome === 'copiar'"><path d="M8 3h10a2 2 0 0 1 2 2v12h-2V5H8zM5 7h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm0 2v11h9V9z" /></template>
    <template v-else-if="nome === 'ok'"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.1 8.4 18.7 7z" /></template>
    <template v-else-if="nome === 'seta-baixo'"><path d="M6.4 8.6 12 14.2l5.6-5.6L19 10l-7 7-7-7z" /></template>
    <template v-else-if="nome === 'fechar'"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z" /></template>
    <template v-else-if="nome === 'seta'"><path d="M13.2 5.3 20 12l-6.8 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3z" /></template>
  </svg>
</template>

<style scoped>
.icone { width: 1.25em; height: 1.25em; flex: none; }
</style>
