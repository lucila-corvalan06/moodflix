<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])

const query = ref('')

function handleSubmit() {
  emit('search', query.value.trim())
}
</script>

<template>
  <form class="search-bar" @submit.prevent="handleSubmit">
    <input
      v-model="query"
      type="text"
      placeholder="Buscar película por título..."
      class="search-bar__input"
    />
    <button type="submit" class="search-bar__button">Buscar</button>
  </form>
</template>