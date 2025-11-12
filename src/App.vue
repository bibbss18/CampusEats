<template>
  <div>
    <Navbar v-if="isLoggedIn" />
    <router-view v-if="!isLoggedIn" @login-success="handleLoginSuccess" />
    <router-view v-else />
    <Footer v-if="isLoggedIn" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from './components/components/layout/Navbar.vue'
import Footer from './components/components/layout/Footer.vue'

const isLoggedIn = ref(false)
const studentId = ref('')

const handleLoginSuccess = (id) => {
  studentId.value = id
  isLoggedIn.value = true
}
</script>
