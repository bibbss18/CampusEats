import { createRouter, createWebHistory } from 'vue-router'

// Pagini
import LoginPage from '../components/components/login/LoginPage.vue'
import HomePage from '../components/components/pages/Home/HomePage.vue'
import DashboardPage from '../components/components/dashboard/DashboardPage.vue'
import RequestsPage from '../components/components/requests/RequestsPage.vue'

const routes = [
  { path: '/', redirect: '/login' },  // prima pagină va fi login
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/home', name: 'Home', component: HomePage },
  { path: '/dashboard', name: 'Dashboard', component: DashboardPage },
  { path: '/requests', name: 'Requests', component: RequestsPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
