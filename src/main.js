import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// Detect system theme
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

// Apply theme to <html>
document.documentElement.setAttribute(
    'data-theme',
    prefersDark ? 'dark' : 'light'
)

createApp(App).mount('#app')
