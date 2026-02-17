<template>
  <div class="login-page">
    <div class="login-box">
      <h1>Employee Engagement Platform</h1>
      <p class="sub">Sign in to continue</p>
      <div v-if="err" class="error">{{ err }}</div>
      <form @submit.prevent="login">
        <input v-model="user" type="text" placeholder="Username" class="input" required />
        <input v-model="pass" type="password" placeholder="Password" class="input" required />
        <button type="submit" class="btn btn-primary" style="width:100%">Login</button>
      </form>
      <p class="hint">Use any username and password to login.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return { user: '', pass: '', err: '' }
  },
  methods: {
    login() {
      this.err = ''
      if (!this.user.trim() || !this.pass.trim()) {
        this.err = 'Enter username and password'
        return
      }
      localStorage.setItem('loggedIn', '1')
      this.$router.push('/dashboard')
    },
  },
}
</script>

<style scoped>
.login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.login-box { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); width: 100%; max-width: 400px; }
.login-box h1 { text-align: center; margin-bottom: 8px; color: #333; font-size: 24px; }
.sub { text-align: center; color: #666; margin-bottom: 24px; }
.hint { margin-top: 20px; text-align: center; font-size: 14px; color: #666; }
</style>
