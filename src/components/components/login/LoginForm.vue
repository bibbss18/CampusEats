<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const studentId = ref('')
const errorMessage = ref('')

const handleLogin = async () => {
  if (!studentId.value) {
    errorMessage.value = 'Student ID este obligatoriu!'
    return
  }

  try {
    const response = await fetch('http://localhost/campuseats/login.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `student_id=${encodeURIComponent(studentId.value)}`
    })

    const data = await response.json()
    console.log('Response from PHP:', data) // vezi aici ce se întoarce

    if (data.success) {
      errorMessage.value = ''
      router.push('/home')  // redirect către HomePage
    } else {
      errorMessage.value = 'Student ID invalid!'
    }

  } catch (err) {
    console.error(err)
    errorMessage.value = 'Eroare server. Încearcă din nou.'
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
    <h1 class="text-4xl font-bold mb-6">CampusEats</h1>

    <div class="bg-gray-800 p-8 rounded-lg shadow-lg w-80">
      <label class="block mb-2 font-semibold">Student ID</label>
      <input
        v-model="studentId"
        type="text"
        placeholder="Ex: STU001"
        class="w-full p-2 mb-4 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        @click="handleLogin"
        class="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded font-semibold"
      >
        LOG IN
      </button>

      <p v-if="errorMessage" class="text-red-500 mt-4">{{ errorMessage }}</p>
    </div>

    <footer class="mt-8 text-gray-400 text-sm">
      © 2025 CampusEats. All rights reserved.
    </footer>
  </div>
</template>

<style scoped>
/* optional: stiluri suplimentare */
</style>
