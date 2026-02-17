import { createRouter, createWebHashHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Employees from '../views/Employees.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: Login },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { auth: true } },
  { path: '/employees', name: 'Employees', component: Employees, meta: { auth: true } },
]

const router = createRouter({ history: createWebHashHistory(), routes })

router.beforeEach((to, from, next) => {
  const loggedIn = !!localStorage.getItem('loggedIn')
  if (to.meta.auth && !loggedIn) next('/login')
  else if (to.path === '/login' && loggedIn) next('/dashboard')
  else next()
})

export default router
