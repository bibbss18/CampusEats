<template>
  <nav class="bg-blue-600 text-white p-4 flex gap-4">
    <!-- Butoanele de navigare -->
    <router-link to="/" class="hover:bg-blue-700 px-3 py-1 rounded">Home</router-link>
    <router-link to="/dashboard" class="hover:bg-blue-700 px-3 py-1 rounded">Dashboard</router-link>
    <router-link to="/requests" class="hover:bg-blue-700 px-3 py-1 rounded">Requests</router-link>
  </nav>
</template>

<script setup></script>

<style scoped>
/* stiluri suplimentare pentru Navbar */
</style>
