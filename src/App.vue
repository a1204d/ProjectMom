<script setup>
import { ref, onMounted } from 'vue'

const theme = ref('light')

// Load saved theme from localStorage if any
onMounted(() => {
  const saved = localStorage.getItem('theme')
  if (saved) {
    theme.value = saved
    document.documentElement.setAttribute('data-theme', saved)
  } else {
    document.documentElement.setAttribute('data-theme', theme.value)
  }
})

// Toggle function
function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem('theme', theme.value)
}
</script>

<template>
  <div id="app">
    <header class="app-header">
      <div class="container header-grid">
        <div class="container title-grid">
          <h1 class="logo">Scheen</h1>
          <p>scheener, dui!</p>
        </div>
        <nav class="nav">
          <a href="#">Home</a>
          <a href="#">About</a>
          <button @click="toggleTheme">
            Switch to {{ theme === 'light' ? 'Dark' : 'Light' }}
          </button>
        </nav>
      </div>
    </header>

    <main class="container app-main">
      <section class="grid-2">
        <div class="card themed-card">S</div>
        <div class="card themed-card">A</div>
      </section>
    </main>

    <footer class="app-footer">
      <div class="container">
        <p>© 2026 Scheen</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* optional tweaks inside App.vue */
.container {
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: var(--space-md);
}
</style>
