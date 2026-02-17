<template>
  <div class="container">
    <h1>Employees</h1>
    <div class="card">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Department</th><th>Position</th>
            <th>Engagement</th><th>Performance</th><th>Attendance</th><th>Risk</th><th>Level</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in employees" :key="e.id">
            <td>{{ e.employeeId }}</td>
            <td>{{ e.name }}</td>
            <td>{{ e.department }}</td>
            <td>{{ e.position }}</td>
            <td>{{ e.engagementScore }}</td>
            <td>{{ e.performanceScore }}</td>
            <td>{{ e.attendanceRate }}%</td>
            <td>{{ e.riskScore }}</td>
            <td><span :class="badgeClass(e.riskLevel)">{{ e.riskLevel }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { mockEmployees } from '../data'
export default {
  name: 'Employees',
  data() {
    return { employees: mockEmployees }
  },
  methods: {
    badgeClass(level) {
      if (level === 'Low') return 'badge badge-success'
      if (level === 'Medium') return 'badge badge-warning'
      return 'badge badge-danger'
    },
  },
}
</script>

<style scoped>
h1 { margin-bottom: 20px; }
</style>
