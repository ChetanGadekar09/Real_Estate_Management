<script setup lang="ts">
import { onMounted, ref } from "vue";
const properties = ref<any[]>([]);
const expandedId = ref<number | null>(null);

const emit = defineEmits<{ (e: "enquire", title: string): void }>();

const toggleDescription = (id: number) => {
  expandedId.value = expandedId.value === id ? null : id;
};

onMounted(async () => {
  const res = await fetch("http://localhost:5000/api/properties");
  const data = await res.json();
  properties.value = data.data;
});
</script>

<template>
  <section class="listings-container">
    <div class="grid-layout">
      <div v-for="p in properties" :key="p.id" class="property-card">
        <div class="image-box">
          <img :src="p.image_url" alt="Property" />
          <div class="location-tag">📍 {{ p.location }}</div>
        </div>

        <div class="content-box">
          <h3 class="property-title">{{ p.title }}</h3>
          
          <div class="description-area">
            <p :class="['desc-text', { 'expanded': expandedId === p.id }]">
              {{ p.description }}
            </p>
            <button 
              v-if="p.description?.length > 100" 
              @click="toggleDescription(p.id)" 
              class="read-more-link"
            >
              {{ expandedId === p.id ? 'Show Less' : 'Read more' }}
            </button>
          </div>

          <div class="card-footer">
            <div class="price-stack">
              <span class="price-label">ESTIMATED PRICE</span>
              <span class="price-value">₹{{ p.price }}</span>
            </div>
            <button class="enquire-btn" @click="emit('enquire', p.title)">
              Enquire
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.listings-container { padding: 60px 20px; max-width: 1400px; margin: 0 auto; }

.grid-layout {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
}

.property-card {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  display: flex;
  flex-direction: column; /* Allows footer to be pushed down */
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  border: 1px solid #f1f5f9;
  height: 100%; /* Important for equal height cards */
}

.image-box { position: relative; height: 240px; }
.image-box img { width: 100%; height: 100%; object-fit: cover; }

.location-tag {
  position: absolute; top: 15px; left: 15px;
  background: rgba(255,255,255,0.9);
  padding: 6px 12px; border-radius: 8px;
  font-size: 12px; font-weight: 700; color: #64748b;
}

.content-box { padding: 24px; display: flex; flex-direction: column; flex-grow: 1; }

.property-title { font-size: 1.5rem; font-weight: 800; color: #1e293b; margin-bottom: 12px; }

.description-area { margin-bottom: 20px; flex-grow: 1; }
.desc-text {
  font-size: 14px; line-height: 1.6; color: #64748b;
  display: -webkit-box;
  -webkit-line-clamp: 3; /* Clips to exactly 3 lines */
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.desc-text.expanded { -webkit-line-clamp: unset; display: block; }

.read-more-link {
  background: none; border: none; color: #6366f1;
  font-size: 13px; font-weight: 700; cursor: pointer; padding: 5px 0;
}

/* FOOTER ALIGNMENT FIX */
.card-footer {
  margin-top: auto; /* Pushes this div to the very bottom of the flex card */
  padding-top: 20px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-label { display: block; font-size: 10px; color: #94a3b8; font-weight: 800; }
.price-value { display: block; font-size: 1.1rem; font-weight: 800; color: #1e293b; }

.enquire-btn {
  background: #1e1b4b; color: white; border: none;
  padding: 10px 24px; border-radius: 10px; font-weight: 700;
  cursor: pointer; transition: 0.2s;
}
.enquire-btn:hover { background: #6366f1; transform: translateY(-2px); }
</style>