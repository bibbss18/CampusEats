<template>
  <div class="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-2 rounded shadow">
    <p>{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  message: String
})
</script>
