<template>
  <div class="flex justify-between my-4">
    <button @click="$emit('prevWeek')" class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Prev</button>
    <span class="font-semibold">{{ currentWeek }}</span>
    <button @click="$emit('nextWeek')" class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Next</button>
  </div>
</template>

<script setup>
defineProps({
  currentWeek: String
})
</script>
