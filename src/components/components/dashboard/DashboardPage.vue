<template>
  <div class="min-h-screen bg-gray-100">
    <Navbar />
    <main class="p-6">
      <h1 class="text-2xl font-bold mb-6">Welcome to CampusEats</h1>
      <MealCardList />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../layout/Navbar.vue'
import Footer from '../layout/Footer.vue'
import MealCardList from './MealCardList.vue'
</script>
s