<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getPopularMovies, searchMovies, discoverByGenres } from '@/services/tmdb'
import MovieCard from '@/components/MovieCard.vue'
import MoodSelector from '@/components/MoodSelector.vue'
import { Dices } from '@lucide/vue'

const route = useRoute()
const router = useRouter()

const movies = ref([])
const isLoading = ref(true)
const errorMessage = ref('')
const currentQuery = ref('')
const currentMood = ref(null)

async function loadPopularMovies() {
  isLoading.value = true
  errorMessage.value = ''
  currentQuery.value = ''
  currentMood.value = null

  try {
    const data = await getPopularMovies()
    movies.value = data.results
  } catch (error) {
    errorMessage.value = 'No pudimos cargar las películas. Intentá de nuevo más tarde.'
    console.error(error)
  } finally {
    isLoading.value = false
  }
}

async function runSearch(query) {
  isLoading.value = true
  errorMessage.value = ''
  currentQuery.value = query
  currentMood.value = null

  try {
    const data = await searchMovies(query)
    movies.value = data.results
  } catch (error) {
    errorMessage.value = 'Ocurrió un error al buscar. Intentá de nuevo.'
    console.error(error)
  } finally {
    isLoading.value = false
  }
}

async function handleMoodSelect(mood) {
  isLoading.value = true
  errorMessage.value = ''
  currentQuery.value = ''
  currentMood.value = mood

  try {
    const data = await discoverByGenres(mood.genres, mood.excludeGenres)
    movies.value = data.results
  } catch (error) {
    errorMessage.value = 'Ocurrió un error al buscar por mood. Intentá de nuevo.'
    console.error(error)
  } finally {
    isLoading.value = false
  }
}

function handleSurpriseMe() {
  if (movies.value.length === 0) return

  const randomIndex = Math.floor(Math.random() * movies.value.length)
  const randomMovie = movies.value[randomIndex]

  router.push(`/pelicula/${randomMovie.id}`)
}

function checkRouteQuery() {
  const q = route.query.q
  if (q) {
    runSearch(q)
  } else {
    loadPopularMovies()
  }
}

onMounted(() => {
  checkRouteQuery()
})

watch(() => route.query.q, () => {
  checkRouteQuery()
})
</script>

<template>
  <div class="home">
    <MoodSelector @select-mood="handleMoodSelect" />

    <button type="button" class="home__surprise-button" @click="handleSurpriseMe">
        <Dices :size="20" />
        Sorprendeme
    </button>


    <p v-if="currentQuery" class="home__status">Resultados para "{{ currentQuery }}"</p>
    <p v-else-if="currentMood" class="home__status">{{ currentMood.label }}</p>
    <p v-else class="home__status">Películas populares</p>

    <p v-if="isLoading">Cargando películas...</p>
    <p v-else-if="errorMessage">{{ errorMessage }}</p>
    <p v-else-if="movies.length === 0">No se encontraron películas.</p>

    <div v-else class="home__grid">
      <MovieCard
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
      />
    </div>
  </div>
</template>