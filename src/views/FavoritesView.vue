<script setup>
import { useFavoritesStore } from '@/stores/favorites'
import MovieCard from '@/components/MovieCard.vue'

const favoritesStore = useFavoritesStore()
</script>

<template>
  <div class="favorites">
    <h1>Mis favoritos</h1>

    <p v-if="favoritesStore.favorites.length === 0">
      Todavía no agregaste ninguna película a favoritos.
    </p>

    <div v-else class="favorites__grid">
      <MovieCard
        v-for="movie in favoritesStore.favorites"
        :key="movie.id"
        :movie="movie"
      />
    </div>
  </div>
</template>