<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <MealCard
      v-for="(meal, index) in meals"
      :key="index"
      :type="meal.type"
      :description="meal.description"
      @action="handleAction"
    />
  </div>
</template>

<script setup>
import MealCard from './MealCard.vue'
import { ref } from 'vue'

const meals = ref([
  { type: 'Lunch', description: 'For students who take only lunch' },
  { type: 'Dinner', description: 'For students who take only dinner' },
  { type: 'Both', description: 'For students who take both lunch and dinner' },
])

const handleAction = (type) => {
  alert(`You clicked on ${type} card`)
}
</script>
