<template>
  <div id="app">
    <nav v-if="isLoggedIn" class="nav">
      <div class="nav-inner">
        <span class="nav-title">Employee Engagement Platform</span>
        <div class="nav-links">
          <router-link to="/dashboard">Dashboard</router-link>
          <router-link to="/employees">Employees</router-link>
          <button @click="logout" class="btn btn-secondary">Logout</button>
        </div>
      </div>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    isLoggedIn() {
      return !!localStorage.getItem('loggedIn')
    },
  },
  methods: {
    logout() {
      localStorage.removeItem('loggedIn')
      this.$router.push('/login')
    },
  },
}
</script>

<style scoped>
.nav { background: #007bff; color: white; padding: 16px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
.nav-inner { max-width: 1200px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; }
.nav-title { font-size: 20px; font-weight: 600; }
.nav-links { display: flex; gap: 20px; align-items: center; }
.nav-links a { color: white; text-decoration: none; font-weight: 500; }
.nav-links a.router-link-active { border-bottom: 2px solid white; padding-bottom: 2px; }
</style>
