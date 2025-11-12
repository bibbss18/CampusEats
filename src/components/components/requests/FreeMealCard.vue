<template>
  <div class="bg-white p-4 rounded shadow mb-3 flex justify-between items-center">
    <div>
      <p class="font-semibold">{{ mealType }} - {{ date }}</p>
      <p class="text-gray-600">Available by: {{ studentName }}</p>
    </div>
    <button
      class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
      @click="$emit('claimMeal', studentName, mealType)"
    >
      Claim Meal
    </button>
  </div>
</template>

<script setup>
defineProps({
  studentName: String,
  mealType: String,
  date: String
})
</script>
