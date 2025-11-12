<template>
  <button
    :class="`px-4 py-2 rounded ${colorClasses} hover:opacity-90`"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  colorClasses: {
    type: String,
    default: 'bg-blue-600 text-white'
  }
})
</script>
