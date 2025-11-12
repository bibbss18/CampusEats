<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">Weekly Menu</h2>
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <MenuDay v-for="(day, index) in week" :key="index" :dayName="day.name" :meals="day.meals" />
    </div>
  </div>
</template>

<script setup>
import MenuDay from './MenuDay.vue'
import { ref } from 'vue'

const week = ref([
  { name: 'Monday', meals: ['Pasta', 'Salad', 'Soup'] },
  { name: 'Tuesday', meals: ['Rice', 'Chicken', 'Vegetables'] },
  { name: 'Wednesday', meals: ['Pizza', 'Soup', 'Fruit'] },
  { name: 'Thursday', meals: ['Sandwich', 'Salad', 'Juice'] },
  { name: 'Friday', meals: ['Fish', 'Rice', 'Vegetables'] },
])
</script>
