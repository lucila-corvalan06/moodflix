<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { getMovieDetails, getWatchProviders } from '@/services/tmdb'
import { useFavoritesStore } from '@/stores/favorites'

const route = useRoute()
const favoritesStore = useFavoritesStore()

const movie = ref(null)
const providers = ref([])
const isLoading = ref(true)
const errorMessage = ref('')

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'
const PROVIDER_ICON_BASE_URL = 'https://image.tmdb.org/t/p/w45'

const isFav = computed(() => {
  return movie.value ? favoritesStore.isFavorite(movie.value.id) : false
})

async function loadMovie() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const movieData = await getMovieDetails(route.params.id)
    movie.value = movieData

    const providersData = await getWatchProviders(route.params.id)
    providers.value = providersData.results?.AR?.flatrate || []
  } catch (error) {
    errorMessage.value = 'No pudimos cargar la película.'
    console.error(error)
  } finally {
    isLoading.value = false
  }
}

function getYear(dateString) {
  return dateString ? dateString.split('-')[0] : 'N/D'
}

function getPosterUrl(path) {
  return path ? `${IMAGE_BASE_URL}${path}` : '/no-poster.png'
}

function handleToggleFavorite() {
  if (!movie.value) return

  favoritesStore.toggleFavorite({
    id: movie.value.id,
    title: movie.value.title,
    poster_path: movie.value.poster_path,
    release_date: movie.value.release_date
  })
}

onMounted(() => {
  loadMovie()
})

watch(() => route.params.id, () => {
  loadMovie()
})
</script>

<template>
  <div class="movie-detail">
    <p v-if="isLoading">Cargando...</p>
    <p v-else-if="errorMessage">{{ errorMessage }}</p>

    <div v-else-if="movie" class="movie-detail__content">
      <img
        :src="getPosterUrl(movie.poster_path)"
        :alt="movie.title"
        class="movie-detail__poster"
      />

      <div class="movie-detail__info">
        <h1>{{ movie.title }}</h1>
        <p class="movie-detail__meta">
          {{ getYear(movie.release_date) }} · {{ movie.runtime }} min · ⭐ {{ movie.vote_average.toFixed(1) }}
        </p>

        <button type="button" class="movie-detail__fav-button" @click="handleToggleFavorite">
          {{ isFav ? '★ Quitar de favoritos' : '☆ Agregar a favoritos' }}
        </button>

        <p class="movie-detail__overview">{{ movie.overview }}</p>

        <div class="movie-detail__genres">
          <span v-for="genre in movie.genres" :key="genre.id" class="movie-detail__genre-tag">
            {{ genre.name }}
          </span>
        </div>

        <div class="movie-detail__providers">
          <h2>Dónde verla</h2>
          <p v-if="providers.length === 0">No disponible en streaming por suscripción en Argentina.</p>
          <div v-else class="movie-detail__providers-list">
            <img
              v-for="provider in providers"
              :key="provider.provider_id"
              :src="`${PROVIDER_ICON_BASE_URL}${provider.logo_path}`"
              :alt="provider.provider_name"
              :title="provider.provider_name"
              class="movie-detail__provider-icon"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>