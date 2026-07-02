import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const STORAGE_KEY = 'moodflix-favorites'

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  }

  const favorites = ref(loadFromStorage())

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
  }

  function isFavorite(movieId) {
    return favorites.value.some((movie) => movie.id === movieId)
  }

  function toggleFavorite(movie) {
    if (isFavorite(movie.id)) {
      favorites.value = favorites.value.filter((m) => m.id !== movie.id)
    } else {
      favorites.value.push(movie)
    }
    saveToStorage()
  }

  return {
    favorites,
    isFavorite,
    toggleFavorite
  }
})