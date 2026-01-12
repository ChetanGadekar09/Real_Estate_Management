<script setup lang="ts">
/* LOGIC REMAINS 100% UNTOUCHED */
import { ref, nextTick } from "vue";
import Navbar from "../components/Navbar.vue";
import Hero from "../components/Hero.vue";
import PropertyGrid from "../components/PropertyGrid.vue";
import EnquirySection from "../components/EnquirySection.vue";

const selectedProperty = ref("");
const enquiryRef = ref<HTMLElement | null>(null);

const handleEnquiry = async (propertyTitle: string) => {
  selectedProperty.value = propertyTitle;
  await nextTick();
  if (enquiryRef.value) {
    enquiryRef.value.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};
</script>

<template>
  <div class="home-wrapper">
    <Navbar />
    
    <main>
      <Hero />

      <section class="features-section">
        <div class="container">
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">💎</div>
              <h3>Exclusive Portfolio</h3>
              <p>Access to off-market listings and premium developments not found elsewhere.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🛡️</div>
              <h3>Vetted Security</h3>
              <p>Every property undergoes a 50-point quality and legal verification check.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🤝</div>
              <h3>Expert Concierge</h3>
              <p>Personalized assistance from legal paperwork to interior design transitions.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="content-section" id="listings">
        <PropertyGrid @enquire="handleEnquiry" />
      </section>

      <section class="testimonial-section">
        <div class="container">
          <div class="testimonial-content">
            <span class="eyebrow">CLIENT VOICES</span>
            <h2>"Growth Catalysts didn't just find us a house; they secured our family's future in a masterpiece of architecture."</h2>
            <div class="client-profile">
              <div class="client-avatar"></div>
              <div>
                <strong>Soham Birari</strong>
                <span>A Proud Customer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section 
        v-if="selectedProperty" 
        ref="enquiryRef" 
        class="enquiry-anchor"
      >
        <EnquirySection :propertyTitle="selectedProperty" />
      </section>
    </main>

    <footer class="footer-minimal">
      <div class="footer-content">
        <div class="footer-brand">GROWTH <span class="highlight">CATALYSTS</span></div>
        <p>&copy; 2026 Estate Management Portal. Designed for Excellence.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');

.home-wrapper {
  background-color: #ffffff;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.container { max-width: 1300px; margin: 0 auto; padding: 0 20px; }

/* Features Section */
.features-section { padding: 80px 0; background: #f8fafc; }
.features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.feature-card {
  padding: 40px;
  background: white;
  border-radius: 30px;
  border: 1px solid #e2e8f0;
  transition: 0.3s;
}
.feature-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.05); }
.feature-icon { font-size: 40px; margin-bottom: 20px; }
.feature-card h3 { font-size: 1.25rem; font-weight: 800; color: #0f172a; margin-bottom: 15px; }
.feature-card p { color: #64748b; line-height: 1.6; font-size: 15px; }

/* Testimonial Section */
.testimonial-section { padding: 120px 0; background: #0f172a; color: white; text-align: center; }
.testimonial-content { max-width: 800px; margin: 0 auto; }
.eyebrow { font-size: 12px; font-weight: 800; color: #6366f1; letter-spacing: 2px; display: block; margin-bottom: 30px; }
.testimonial-content h2 { font-size: 2.2rem; font-weight: 700; line-height: 1.4; font-style: italic; margin-bottom: 40px; }
.client-profile { display: flex; align-items: center; justify-content: center; gap: 15px; }
.client-avatar { width: 50px; height: 50px; background: #1e293b; border-radius: 50%; }
.client-profile strong { display: block; font-size: 16px; }
.client-profile span { font-size: 13px; color: #94a3b8; }

.enquiry-anchor { padding-top: 40px; animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1); }

@keyframes slideUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

.footer-minimal {
  padding: 80px 0;
  border-top: 1px solid #f1f5f9;
  text-align: center;
}
.footer-brand { font-weight: 800; font-size: 1.2rem; margin-bottom: 10px; }
.highlight { color: #6366f1; }
.footer-minimal p { color: #94a3b8; font-size: 13px; }

@media (max-width: 900px) {
  .features-grid { grid-template-columns: 1fr; }
}
</style>