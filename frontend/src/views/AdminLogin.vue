<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const email = ref("");
const password = ref("");
const error = ref("");

const login = async () => {
  error.value = "";
  try {
    const res = await fetch("http://localhost:5000/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.value, password: password.value })
    });
    const data = await res.json();
    if (data.success) {
      localStorage.setItem("admin_token", data.token);
      router.push("/admin/dashboard");
    } else {
      error.value = "Invalid credentials";
    }
  } catch (err) {
    error.value = "Server error";
  }
};
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="brand-header">
        <span class="brand-top">ADMIN<span class="text-highlight">PORTAL</span></span>
        <span class="brand-sub">MANAGEMENT SYSTEM</span>
      </div>
      
      <h2>Welcome Back</h2>
      <p class="subtitle">Enter your credentials to access the dashboard</p>

      <div class="form-group">
        <label class="input-label">EMAIL ADDRESS</label>
        <input v-model="email" type="email" placeholder="admin@estate.com" />
      </div>

      <div class="form-group">
        <label class="input-label">PASSWORD</label>
        <input v-model="password" type="password" placeholder="••••••••" />
      </div>

      <button @click="login" class="submit-btn">Login to Dashboard</button>

      <p v-if="error" class="error-msg">{{ error }}</p>

      <div class="back-home">
        <a href="/">← Back to Website</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a; /* Matching your Hero background */
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: white;
  padding: 50px 40px;
  border-radius: 30px;
  box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
}

.brand-header { text-align: center; margin-bottom: 30px; display: flex; flex-direction: column; }
.brand-top { font-weight: 800; font-size: 1.4rem; color: #1e1b4b; letter-spacing: -0.5px; }
.text-highlight { color: #6366f1; }
.brand-sub { font-size: 10px; letter-spacing: 2px; color: #6366f1; font-weight: 700; }

h2 { color: #1e1b4b; font-size: 1.5rem; font-weight: 800; margin-bottom: 8px; text-align: center; }
.subtitle { color: #64748b; font-size: 14px; text-align: center; margin-bottom: 30px; }

.form-group { margin-bottom: 20px; }
.input-label { font-size: 11px; font-weight: 800; color: #94a3b8; margin-bottom: 8px; display: block; letter-spacing: 1px; }

input {
  width: 100%;
  padding: 14px;
  background: #f1f5f9;
  border: 1px solid transparent;
  border-radius: 12px;
  font-family: inherit;
  transition: all 0.2s;
}

input:focus { outline: none; background: white; border-color: #6366f1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1); }

.submit-btn {
  width: 100%;
  padding: 16px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 10px;
  transition: transform 0.2s;
}

.submit-btn:hover { transform: translateY(-2px); background: #4f46e5; }

.error-msg { color: #ef4444; font-size: 13px; text-align: center; margin-top: 15px; font-weight: 600; }
.back-home { margin-top: 25px; text-align: center; }
.back-home a { color: #94a3b8; text-decoration: none; font-size: 13px; font-weight: 600; }
</style>