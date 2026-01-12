<script setup lang="ts">
/* LOGIC PRESERVED */
import { ref } from "vue";
const props = defineProps<{ propertyTitle: string }>();
const form = ref({ name: "", email: "", phone: "", message: "" });
const success = ref(false);
const error = ref("");

const submitEnquiry = async () => {
  success.value = false;
  error.value = "";
  try {
    const res = await fetch("http://localhost:5000/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form.value, property_title: props.propertyTitle })
    });
    const data = await res.json();
    if (data.success) {
      success.value = true;
      form.value = { name: "", email: "", phone: "", message: "" };
    } else { error.value = "Submission failed"; }
  } catch { error.value = "Server not reachable"; }
};
</script>

<template>
  <section class="enquiry-section">
    <div class="enquiry-container">
      <div class="enquiry-grid-layout">
        
        <div class="info-content">
          <div class="status-badge">RESERVATIONS OPEN</div>
          <h2 class="form-title">
            Begin Your Journey <br />
            <span class="property-highlight">at {{ propertyTitle }}</span>
          </h2>
          <p class="form-sub">Our advisors will provide a private tour and a customized financial prospectus for this property.</p>
          
          <div class="contact-methods">
            <div class="c-item">
              <span class="c-icon">🏢</span>
              <div>
                <strong>Visit Lounge</strong>
                <p>Skyline Towers, Floor 42</p>
              </div>
            </div>
            <div class="c-item">
              <span class="c-icon">📞</span>
              <div>
                <strong>Direct Line</strong>
                <p>+91 73500 47697</p>
              </div>
            </div>
          </div>
        </div>

        <div class="form-card-wrapper">
          <div v-if="!success" class="glass-form-card">
            <form @submit.prevent="submitEnquiry">
              <div class="form-row">
                <div class="input-box">
                  <label>FULL NAME</label>
                  <input v-model="form.name" placeholder="Johnathan Doe" required />
                </div>
              </div>

              <div class="form-group-flex">
                <div class="input-box">
                  <label>EMAIL ADDRESS</label>
                  <input v-model="form.email" type="email" placeholder="john@luxury.com" required />
                </div>
                <div class="input-box">
                  <label>PHONE</label>
                  <input v-model="form.phone" placeholder="+91 00000 00000" />
                </div>
              </div>

              <div class="form-row">
                <div class="input-box">
                  <label>MESSAGE (OPTIONAL)</label>
                  <textarea v-model="form.message" placeholder="Tell us about your requirements..." rows="3"></textarea>
                </div>
              </div>

              <button type="submit" class="btn-submit-luxury">
                Submit Interest
                <span class="btn-arrow">→</span>
              </button>
              
              <p v-if="error" class="error-text">⚠️ {{ error }}</p>
            </form>
          </div>

          <div v-else class="success-state-card">
            <div class="success-icon-wrap">
              <div class="success-check">✓</div>
            </div>
            <h3>Request Received</h3>
            <p>A concierge member will contact you shortly regarding <strong>{{ propertyTitle }}</strong>.</p>
            <button @click="success = false" class="btn-reset">Send Another Request</button>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.enquiry-section {
  padding: 100px 40px;
  background: #0f172a; /* Sophisticated dark theme */
  color: white;
  border-radius: 60px 60px 0 0;
  margin-top: -60px;
  position: relative;
  z-index: 5;
}

.enquiry-container { max-width: 1200px; margin: 0 auto; }
.enquiry-grid-layout { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: center; }

/* --- Info Content --- */
.status-badge { background: rgba(99, 102, 241, 0.2); color: #818cf8; padding: 6px 14px; border-radius: 10px; font-size: 11px; font-weight: 800; display: inline-block; margin-bottom: 20px; }
.form-title { font-size: 3rem; font-weight: 800; line-height: 1.1; margin-bottom: 20px; }
.property-highlight { color: #818cf8; }
.form-sub { color: #94a3b8; font-size: 1.1rem; line-height: 1.6; margin-bottom: 40px; }

.contact-methods { display: flex; flex-direction: column; gap: 25px; }
.c-item { display: flex; gap: 15px; align-items: center; }
.c-icon { width: 45px; height: 45px; background: rgba(255,255,255,0.05); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; }
.c-item strong { display: block; color: white; font-size: 15px; }
.c-item p { color: #64748b; font-size: 13px; }

/* --- Form Card --- */
.glass-form-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  padding: 50px;
  border-radius: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.form-group-flex { display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px; }
.input-box { margin-bottom: 25px; }
.input-box label { display: block; font-size: 10px; font-weight: 800; color: #64748b; margin-bottom: 10px; letter-spacing: 1px; }

input, textarea {
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 16px;
  border-radius: 14px;
  color: white;
  font-family: inherit;
  transition: 0.3s;
}

input:focus, textarea:focus { outline: none; border-color: #818cf8; background: rgba(255,255,255,0.08); }

.btn-submit-luxury {
  width: 100%;
  padding: 20px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 18px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: 0.3s;
}
.btn-submit-luxury:hover { background: #4f46e5; transform: translateY(-3px); }

/* --- Success State --- */
.success-state-card { text-align: center; padding: 40px; background: rgba(255,255,255,0.03); border-radius: 40px; border: 1px solid rgba(255,255,255,0.1); }
.success-icon-wrap { width: 80px; height: 80px; background: #059669; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 30px; }
.btn-reset { margin-top: 25px; background: transparent; border: 1px solid #64748b; color: white; padding: 10px 20px; border-radius: 12px; cursor: pointer; }

@media (max-width: 900px) {
  .enquiry-grid-layout { grid-template-columns: 1fr; }
  .enquiry-section { padding: 60px 20px; }
  .glass-form-card { padding: 30px; }
}
</style>