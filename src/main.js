import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { revelar } from './composables/revelar.js'

createApp(App).directive('revelar', revelar).mount('#app')
