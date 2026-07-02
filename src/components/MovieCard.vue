<script setup>
import { computed } from 'vue'
import { Heart, Bookmark } from '@lucide/vue'
import { useFavoritesStore } from '@/stores/favorites'
import { useWatchLaterStore } from '@/stores/watchLater'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const favoritesStore = useFavoritesStore()
const watchLaterStore = useWatchLaterStore()

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w342'

const isFav = computed(() => favoritesStore.isFavorite(props.movie.id))
const isInWatchLater = computed(() => watchLaterStore.isInWatchLater(props.movie.id))

function getPosterUrl(path) {
  return path ? `${IMAGE_BASE_URL}${path}` : '/no-poster.png'
}

function getYear(dateString) {
  return dateString ? dateString.split('-')[0] : 'N/D'
}

function getMovieData() {
  return {
    id: props.movie.id,
    title: props.movie.title,
    poster_path: props.movie.poster_path,
    release_date: props.movie.release_date
  }
}

function handleToggleFavorite(event) {
  event.preventDefault()
  event.stopPropagation()
  favoritesStore.toggleFavorite(getMovieData())
}

function handleToggleWatchLater(event) {
  event.preventDefault()
  event.stopPropagation()
  watchLaterStore.toggleWatchLater(getMovieData())
}
</script>

<template>
  <RouterLink :to="`/pelicula/${movie.id}`" class="movie-card">
    <div class="movie-card__poster-wrap">
      <img
        :src="getPosterUrl(movie.poster_path)"
        :alt="movie.title"
        class="movie-card__poster"
        loading="lazy"
      />

      <div class="movie-card__actions">
        <button
          type="button"
          class="movie-card__action-btn"
          :class="{ 'movie-card__action-btn--active': isFav }"
          title="Favoritos"
          @click="handleToggleFavorite"
        >
          <Heart :size="18" :fill="isFav ? 'currentColor' : 'none'" />
        </button>

        <button
          type="button"
          class="movie-card__action-btn"
          :class="{ 'movie-card__action-btn--active': isInWatchLater }"
          title="Ver más tarde"
          @click="handleToggleWatchLater"
        >
          <Bookmark :size="18" :fill="isInWatchLater ? 'currentColor' : 'none'" />
        </button>
      </div>
    </div>

    <div class="movie-card__info">
      <h3 class="movie-card__title">{{ movie.title }}</h3>
      <span class="movie-card__year">{{ getYear(movie.release_date) }}</span>
    </div>
  </RouterLink>
</template>