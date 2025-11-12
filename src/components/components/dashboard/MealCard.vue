<template>
  <div class="bg-white shadow-md rounded p-4 flex flex-col items-center text-center">
    <h2 class="text-lg font-semibold mb-2">{{ type }}</h2>
    <p class="text-gray-600 mb-4">{{ description }}</p>
    <button
      class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      @click="$emit('action', type)"
    >
      See Details
    </button>
  </div>
</template>

<script setup>
defineProps({
  type: String,        // Tipul abonamentului: "Lunch", "Dinner", "Both"
  description: String, // Text descriptiv pentru card
})
</script>
