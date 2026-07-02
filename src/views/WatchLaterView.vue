<script setup>
import { useWatchLaterStore } from '@/stores/watchLater'
import MovieCard from '@/components/MovieCard.vue'

const watchLaterStore = useWatchLaterStore()
</script>

<template>
  <div class="watch-later">
    <h1>Ver más tarde</h1>

    <p v-if="watchLaterStore.watchLater.length === 0">
      Todavía no agregaste ninguna película a esta lista.
    </p>

    <div v-else class="watch-later__grid">
      <MovieCard
        v-for="movie in watchLaterStore.watchLater"
        :key="movie.id"
        :movie="movie"
      />
    </div>
  </div>
</template>