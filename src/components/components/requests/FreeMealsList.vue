<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">Free Meals</h2>
    <FreeMealCard
      v-for="(meal, index) in freeMeals"
      :key="index"
      :studentName="meal.studentName"
      :mealType="meal.mealType"
      :date="meal.date"
      @claimMeal="handleClaimMeal"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FreeMealCard from './FreeMealCard.vue'

const freeMeals = ref([
  { studentName: 'Ioana Marin', mealType: 'Lunch', date: 'Thursday' },
  { studentName: 'Andrei Pop', mealType: 'Dinner', date: 'Friday' }
])

const handleClaimMeal = (studentName, mealType) => {
  alert(`You claimed ${mealType} from ${studentName}`)
}
</script>
