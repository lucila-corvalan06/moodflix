<script setup>
import { moods } from '@/constants/moods'
import { CloudRain, Laugh, Brain, Eye, Heart, Popcorn } from '@lucide/vue'

const emit = defineEmits(['select-mood'])

const iconComponents = {
  CloudRain,
  Laugh,
  Brain,
  Eye,
  Heart,
  Popcorn
}

function handleMoodClick(mood) {
  emit('select-mood', mood)
}
</script>

<template>
  <div class="mood-selector">
    <button
      v-for="mood in moods"
      :key="mood.id"
      type="button"
      class="mood-selector__chip"
      @click="handleMoodClick(mood)"
    >
      <component :is="iconComponents[mood.icon]" class="mood-selector__icon" :size="18" />
      {{ mood.label }}
    </button>
  </div>
</template>