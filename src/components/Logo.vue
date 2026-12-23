<script setup>
// Logo do Vozuê: o MESMO desenho do app (vozue/ui/index.html, símbolo "logo-vozue").
// Desenhado aqui para acompanhar as cores escolhidas na Personalização, como no próprio app.
const id = `logo-g-${Math.random().toString(36).slice(2, 8)}`
</script>

<template>
  <svg class="logo" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient :id="id" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--acento)" />
        <stop offset="1" stop-color="var(--acento-2)" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="15" :fill="`url(#${id})`" />
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19.5 33V29a12.5 12.5 0 0 1 25 0v4" stroke="#fff7ef" stroke-width="2.6" />
      <rect x="15.2" y="28.6" width="5.4" height="9.6" rx="2.7" fill="#fff7ef" />
      <rect x="43.4" y="28.6" width="5.4" height="9.6" rx="2.7" fill="#fff7ef" />
      <rect x="24" y="17.5" width="16" height="25" rx="8" fill="#fff4e8" />
      <circle cx="29.2" cy="27.6" r="1.7" fill="#1f2a30" />
      <path d="M33.2 27.8q1.9-2.3 3.8 0" stroke="#1f2a30" stroke-width="1.6" />
      <path d="M28 32.2h8q-.6 5-4 5t-4-5z" fill="var(--acento)" stroke="#1f2a30" stroke-width="1.2" />
      <path d="M20.5 39.5a11.5 11.5 0 0 0 23 0" stroke="#fff7ef" stroke-width="2.4" />
      <path d="M32 51v4.2M27 55.6h10" stroke="#fff7ef" stroke-width="2.6" />
      <path d="M10.5 31v6M14 27.5v13M50 27.5v13M53.5 31v6" stroke="#e8f3ee" stroke-width="2" />
      <path d="M46.5 14.5l2.5-4.6M48.6 18.2l4.6-2.4M49.6 22.4l4.8-.2" stroke="var(--acento)" stroke-width="2.4" />
    </g>
  </svg>
</template>

<style scoped>
.logo { display: block; flex: none; }
</style>
