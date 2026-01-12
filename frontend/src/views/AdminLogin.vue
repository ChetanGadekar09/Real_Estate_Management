<script setup lang="ts">
/* LOGIC REMAINS 100% UNTOUCHED */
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
    } else { error.value = "Invalid credentials"; }
  } catch (err) { error.value = "Server error"; }
};
</script>

<template>
  <div class="login-page">
    <div class="mesh-background"></div>
    <div class="login-card">
      <div class="login-header">
        <div class="logo-circle">GC</div>
        <h1>Portal Login</h1>
        <p>Access the real estate inventory engine</p>
      </div>
      
      <div class="form-container">
        <div class="input-field">
          <label>OFFICIAL EMAIL</label>
          <input v-model="email" type="email" placeholder="name@growthcatalysts.com" />
        </div>

        <div class="input-field">
          <label>SECURE PASSWORD</label>
          <input v-model="password" type="password" placeholder="••••••••" />
        </div>

        <button @click="login" class="login-btn">
          Authenticate Account
        </button>

        <Transition name="fade">
          <p v-if="error" class="error-toast">{{ error }}</p>
        </Transition>
      </div>

      <div class="footer-links">
        <a href="/">Return to Public Site</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page { 
  min-height: 100vh; display: flex; align-items: center; justify-content: center; 
  background: #0f172a; position: relative; overflow: hidden;
}

.mesh-background {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%);
  filter: blur(80px);
}

.login-card {
  width: 100%; max-width: 440px; background: white; padding: 60px 45px;
  border-radius: 40px; box-shadow: 0 40px 100px -20px rgba(0,0,0,0.4);
  position: relative; z-index: 10;
}

.logo-circle {
  width: 50px; height: 50px; background: #6366f1; color: white;
  display: flex; align-items: center; justify-content: center;
  border-radius: 15px; font-weight: 900; margin: 0 auto 20px;
}

.login-header { text-align: center; margin-bottom: 40px; }
.login-header h1 { font-size: 24px; font-weight: 800; color: #1e293b; margin-bottom: 8px; }
.login-header p { color: #64748b; font-size: 14px; }

.input-field { margin-bottom: 24px; }
.input-field label { display: block; font-size: 10px; font-weight: 800; color: #94a3b8; margin-bottom: 10px; letter-spacing: 1px; }
input { 
  width: 100%; padding: 16px; background: #f8fafc; border: 2px solid #f1f5f9;
  border-radius: 16px; font-size: 14px; transition: 0.3s;
}
input:focus { outline: none; border-color: #6366f1; background: white; box-shadow: 0 0 0 5px rgba(99, 102, 241, 0.1); }

.login-btn {
  width: 100%; padding: 18px; background: #1e1b4b; color: white;
  border: none; border-radius: 18px; font-weight: 700; cursor: pointer;
  transition: 0.3s; margin-top: 10px;
}
.login-btn:hover { background: #6366f1; transform: translateY(-2px); box-shadow: 0 15px 30px rgba(99, 102, 241, 0.3); }

.error-toast { 
  background: #fee2e2; color: #ef4444; padding: 12px; border-radius: 12px;
  text-align: center; font-size: 13px; font-weight: 700; margin-top: 20px;
}

.footer-links { text-align: center; margin-top: 40px; }
.footer-links a { color: #94a3b8; text-decoration: none; font-size: 13px; font-weight: 600; transition: 0.2s; }
.footer-links a:hover { color: #6366f1; }
</style>