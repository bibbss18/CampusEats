<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">Meal Requests</h2>
    <RequestCard
      v-for="(request, index) in requests"
      :key="index"
      :studentName="request.studentName"
      :mealType="request.mealType"
      :date="request.date"
      @giveMeal="handleGiveMeal"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import RequestCard from './RequestCard.vue'

const requests = ref([
  { studentName: 'Ana Popescu', mealType: 'Lunch', date: 'Monday' },
  { studentName: 'Mihai Ionescu', mealType: 'Dinner', date: 'Tuesday' },
  { studentName: 'Maria Georgescu', mealType: 'Both', date: 'Wednesday' }
])

const handleGiveMeal = (studentName, mealType) => {
  alert(`You gave your ${mealType} to ${studentName}`)
}
</script>
