<template>
  <div class="bg-gray-100 p-4 rounded shadow">
    <h3 class="font-semibold mb-2">{{ dayName }}</h3>
    <MenuItem v-for="(meal, index) in meals" :key="index" :itemName="meal" />
  </div>
</template>

<script setup>
import MenuItem from './MenuItem.vue'

defineProps({
  dayName: String,       // Ziua săptămânii: Luni, Marți...
  meals: Array           // Lista felurilor de mâncare
})
</script>
