import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useWatchLaterStore = defineStore('watchLater', () => {
  const STORAGE_KEY = 'moodflix-watch-later'

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  }

  const watchLater = ref(loadFromStorage())

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchLater.value))
  }

  function isInWatchLater(movieId) {
    return watchLater.value.some((movie) => movie.id === movieId)
  }

  function toggleWatchLater(movie) {
    if (isInWatchLater(movie.id)) {
      watchLater.value = watchLater.value.filter((m) => m.id !== movie.id)
    } else {
      watchLater.value.push(movie)
    }
    saveToStorage()
  }

  return {
    watchLater,
    isInWatchLater,
    toggleWatchLater
  }
})