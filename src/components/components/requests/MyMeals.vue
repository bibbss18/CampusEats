<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">My Meals</h2>
    <ul class="list-disc pl-5">
      <li v-for="(meal, index) in myMeals" :key="index">
        {{ meal.mealType }} - {{ meal.date }} ({{ meal.status }})
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const myMeals = ref([
  { mealType: 'Lunch', date: 'Monday', status: 'Reserved' },
  { mealType: 'Dinner', date: 'Tuesday', status: 'Offered' },
  { mealType: 'Both', date: 'Wednesday', status: 'Received' }
])
</script>
