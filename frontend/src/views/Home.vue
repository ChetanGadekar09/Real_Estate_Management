<script setup lang="ts">
import { ref, nextTick } from "vue";
import Navbar from "../components/Navbar.vue";
import Hero from "../components/Hero.vue";
import PropertyGrid from "../components/PropertyGrid.vue";
import EnquirySection from "../components/EnquirySection.vue";

const selectedProperty = ref("");
const enquiryRef = ref<HTMLElement | null>(null);

const handleEnquiry = async (propertyTitle: string) => {
  selectedProperty.value = propertyTitle;
  
  // Wait for Vue to render the EnquirySection, then scroll to it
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

      <section class="content-section">
        <PropertyGrid @enquire="handleEnquiry" />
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
      <p>&copy; 2026 Estate Management Portal. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
/* Ensure the font and base styles match your 
   Plus Jakarta Sans aesthetic 
*/
.home-wrapper {
  background-color: #fafbfc;
  min-height: 100vh;
  overflow-x: hidden;
}

.content-section {
  padding-bottom: 60px;
}

/* Animation for when the Enquiry Section appears 
*/
.enquiry-anchor {
  padding-top: 40px;
  animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.footer-minimal {
  padding: 60px 40px;
  text-align: center;
  background: #ffffff;
  border-top: 1px solid #f1f5f9;
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.5px;
}

/* Optional: Smooth scroll behavior for the whole document */
:global(html) {
  scroll-behavior: smooth;
}
</style>