<script setup lang="ts">
import { onMounted, ref } from "vue";
import { fetchProperties } from "../services/api";

const emit = defineEmits<{
  (e: "enquire", title: string): void;
}>();

const properties = ref<any[]>([]);
const defaultImage = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80";

onMounted(async () => {
  const res = await fetchProperties();
  properties.value = res.data;
});
</script>

<template>
  <section class="listings">
    <div class="section-header">
      <span class="subtitle">Exclusive Listings</span>
      <h2 class="listings-title">Featured Properties</h2>
    </div>

    <div class="property-grid">
      <div class="property-card" v-for="p in properties" :key="p.id">
        <div class="image-container">
          <img :src="p.image_url || defaultImage" alt="Property Image" />
          <div class="property-badge">FOR SALE</div>
        </div>

        <div class="card-body">
          <div class="location-tag">📍 {{ p.location }}</div>
          <h3>{{ p.title }}</h3>
          <p class="description-short">{{ p.description || 'Premium residential space with modern amenities.' }}</p>
          
          <div class="card-footer">
            <div class="price-box">
              <span class="price-label">ESTIMATED PRICE</span>
              <span class="price-val">₹ {{ p.price }}</span>
            </div>
            <button class="enquire-btn-small" @click="emit('enquire', p.title)">
              Enquire
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>