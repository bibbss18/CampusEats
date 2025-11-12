<template>
  <div class="bg-white p-4 rounded shadow mb-3 flex justify-between items-center">
    <div>
      <p class="font-semibold">{{ studentName }}</p>
      <p class="text-gray-600">{{ mealType }} - {{ date }}</p>
    </div>
    <button
      class="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
      @click="$emit('giveMeal', studentName, mealType)"
    >
      Give my meal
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
