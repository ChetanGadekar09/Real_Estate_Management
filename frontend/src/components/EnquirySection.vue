<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{ propertyTitle: string }>();

const form = ref({
  name: "",
  email: "",
  phone: "",
  message: ""
});

const success = ref(false);
const error = ref("");

const submitEnquiry = async () => {
  success.value = false;
  error.value = "";

  try {
    const res = await fetch("http://localhost:5000/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form.value,
        property_title: props.propertyTitle
      })
    });

    const data = await res.json();

    if (data.success) {
      success.value = true;
      form.value = { name: "", email: "", phone: "", message: "" };
    } else {
      error.value = "Submission failed";
    }
  } catch {
    error.value = "Server not reachable";
  }
};
</script>

<template>
  <section class="enquiry-section">
    <div class="enquiry-container">
      <div class="enquiry-info">
        <span class="subtitle">Get in Touch</span>
        <h2>Interested in <br/><span class="text-highlight">{{ propertyTitle }}?</span></h2>
        <p>Fill out the form and our property experts will get back to you within 24 hours.</p>
        <div class="contact-pill">📞 +91 73500 47697</div>
      </div>

      <div class="enquiry-card">
        <div v-if="!success">
          <form @submit.prevent="submitEnquiry">
            <div class="form-row">
              <label class="input-label">YOUR FULL NAME</label>
              <input v-model="form.name" placeholder="John Doe" required />
            </div>
            
            <div class="form-row">
              <label class="input-label">EMAIL ADDRESS</label>
              <input v-model="form.email" type="email" placeholder="john@example.com" required />
            </div>

            <div class="form-row">
              <label class="input-label">PHONE NUMBER</label>
              <input v-model="form.phone" placeholder="+91 00000 00000" />
            </div>

            <div class="form-row">
              <label class="input-label">MESSAGE</label>
              <textarea v-model="form.message" placeholder="I am interested in this property..." rows="3"></textarea>
            </div>

            <button type="submit" class="submit-btn">Send Enquiry</button>
            <p v-if="error" class="error-msg">{{ error }}</p>
          </form>
        </div>

        <div v-else class="success-card">
          <div class="success-circle">✓</div>
          <h3>Enquiry Sent!</h3>
          <p>We have received your interest in {{ propertyTitle }}. Our team will contact you shortly.</p>
          <button @click="success = false" class="btn-outline" style="color: #1e1b4b; border-color: #1e1b4b;">Send Another</button>
        </div>
      </div>
    </div>
  </section>
</template>