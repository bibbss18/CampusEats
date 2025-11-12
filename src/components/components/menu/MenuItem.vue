<template>
  <div class="bg-white p-2 rounded shadow mb-2">
    {{ itemName }}
  </div>
</template>

<script setup>
defineProps({
  itemName: String, // Numele felului de mâncare
})
</script>
