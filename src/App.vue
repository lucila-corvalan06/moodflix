<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Menu, X } from '@lucide/vue'
import SearchBar from '@/components/SearchBar.vue'

const router = useRouter()
const isMenuOpen = ref(false)

function handleSearch(query) {
  isMenuOpen.value = false
  router.push({ path: '/', query: query ? { q: query } : {} })
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <div id="app-layout">
    <nav class="main-nav">
      <div class="main-nav__top">
        <RouterLink to="/" class="main-nav__logo" @click="closeMenu">Moodflix</RouterLink>

        <button type="button" class="main-nav__toggle" @click="toggleMenu">
          <X v-if="isMenuOpen" :size="24" />
          <Menu v-else :size="24" />
        </button>
      </div>

      <div class="main-nav__collapsible" :class="{ 'main-nav__collapsible--open': isMenuOpen }">
        <div class="main-nav__links">
          <RouterLink to="/" class="main-nav__link" @click="closeMenu">Inicio</RouterLink>
          <RouterLink to="/favoritos" class="main-nav__link" @click="closeMenu">Mis favoritos</RouterLink>
          <RouterLink to="/ver-mas-tarde" class="main-nav__link" @click="closeMenu">Ver más tarde</RouterLink>
        </div>

        <SearchBar @search="handleSearch" />
      </div>
    </nav>

    <router-view />
  </div>
</template>