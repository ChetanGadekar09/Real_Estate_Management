<script setup lang="ts">
/* LOGIC PRESERVED 100% */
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
                  <textarea v-model="form.message" placeholder="Tell us about your requirements..." rows="4"></textarea>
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
  padding: 120px 0;
  background: #0f172a;
  color: white;
  border-radius: 60px 60px 0 0;
  margin-top: -60px;
  position: relative;
  z-index: 5;
}

.enquiry-container { 
  max-width: 1400px; /* Increased to allow full spread */
  margin: 0 auto; 
  padding: 0 5%;
}

.enquiry-grid-layout { 
  display: flex; /* Switched from Grid to Flex for better control */
  justify-content: space-between;
  align-items: flex-start;
  gap: 100px; 
}

/* --- Info Content --- */
.info-content {
  flex: 1; /* Takes up only as much space as needed */
  min-width: 400px;
}

.status-badge { background: rgba(99, 102, 241, 0.2); color: #818cf8; padding: 6px 14px; border-radius: 10px; font-size: 11px; font-weight: 800; display: inline-block; margin-bottom: 20px; }
.form-title { font-size: 3.5rem; font-weight: 800; line-height: 1.1; margin-bottom: 25px; }
.property-highlight { color: #818cf8; }
.form-sub { color: #94a3b8; font-size: 1.2rem; line-height: 1.6; margin-bottom: 50px; }

/* --- The Form Card (The Main Change) --- */
.form-card-wrapper {
  flex: 1.5; /* Gives the form more weight than the text */
  width: 100%;
}

.glass-form-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  padding: 60px; 
  border-radius: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  
  /* CRITICAL: This ensures the form is never squashed */
  min-width: 550px; 
  width: 100%;
}

/* Fix for Email & Phone Row */
.form-group-flex { 
  display: flex;
  gap: 25px; 
  width: 100%;
  margin-bottom: 25px;
}

.form-group-flex .input-box {
  flex: 1; /* Forces inputs to share space 50/50 */
  margin-bottom: 0; /* Override default margin for this row */
}

.input-box { margin-bottom: 25px; width: 100%; }
.input-box label { display: block; font-size: 11px; font-weight: 800; color: #64748b; margin-bottom: 12px; letter-spacing: 1.5px; }

input, textarea {
  width: 100%; 
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 18px;
  border-radius: 16px;
  color: white;
  font-family: inherit;
  font-size: 16px;
  box-sizing: border-box; /* Ensures padding doesn't shrink the input */
}

.btn-submit-luxury {
  width: 100%;
  padding: 22px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 20px;
  font-weight: 800;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
}

/* Mobile Responsiveness */
@media (max-width: 1100px) {
  .enquiry-grid-layout { flex-direction: column; align-items: stretch; gap: 60px; }
  .glass-form-card { min-width: unset; padding: 40px 25px; }
  .form-title { font-size: 2.8rem; }
}

@media (max-width: 600px) {
  .form-group-flex { flex-direction: column; }
}
</style>