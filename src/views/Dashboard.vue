<template>
  <div class="container">
    <h1>Dashboard</h1>
    <div class="stats">
      <div class="stat"><h3>Total Employees</h3><div class="val">{{ stats.totalEmployees }}</div></div>
      <div class="stat"><h3>High Risk</h3><div class="val danger">{{ stats.highRiskEmployees }}</div></div>
      <div class="stat"><h3>Avg Engagement</h3><div class="val">{{ stats.avgEngagementScore }}</div></div>
      <div class="stat">
        <h3>Risk Distribution</h3>
        <div class="risk">Low: {{ stats.riskDistribution.Low }}</div>
        <div class="risk">Medium: {{ stats.riskDistribution.Medium }}</div>
        <div class="risk">High: {{ stats.riskDistribution.High }}</div>
      </div>
    </div>
    <div class="card">
      <p>View all employees on the Employees page.</p>
      <router-link to="/employees" class="btn btn-primary" style="margin-top:12px;display:inline-block">View Employees</router-link>
    </div>
  </div>
</template>

<script>
import { dashboardStats } from '../data'
export default {
  name: 'Dashboard',
  data() {
    return { stats: dashboardStats }
  },
}
</script>

<style scoped>
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 24px; }
.stat { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.stat h3 { font-size: 14px; color: #666; margin-bottom: 8px; }
.val { font-size: 28px; font-weight: bold; color: #007bff; }
.val.danger { color: #dc3545; }
.risk { padding: 4px 0; }
</style>
