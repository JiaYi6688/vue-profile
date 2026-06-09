import { createRouter, createWebHistory } from 'vue-router'
import Enter from '../components/enter.vue'
import Index from '../components/index.vue'
import Manager from '../components/Manager.vue'

const routes = [
  { path: '/', name: 'Enter', component: Enter },
  { path: '/index', name: 'Index', component: Index },
  { path: '/manager', name: 'Manager', component: Manager }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router