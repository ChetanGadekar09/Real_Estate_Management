<script setup lang="ts">
import heroHouse from "../assets/hero-house.jpg";

/* ✅ SCROLL HANDLER */
const scrollToListings = () => {
  const el = document.getElementById("listings");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <section class="hero">
    <div class="hero-container">
      <div class="hero-content">
        <div class="hero-badge-container">
          <span class="pulse-dot"></span>
          <span class="hero-badge">PREMIUM REAL ESTATE 2026</span>
        </div>
        
        <h1 class="hero-title">
          Elevate Your <br />
          <span class="text-gradient">Living Standards</span>
        </h1>
        
        <p class="hero-subtitle">
          Experience architectural excellence. We curate hand-picked premium properties designed specifically for modern luxury living and sustainable comfort.
        </p>
        
        <div class="hero-actions">
          <!-- ✅ UPDATED BUTTON -->
          <button class="btn-primary-glow" @click="scrollToListings">
            Explore Properties
          </button>

          <button class="btn-secondary-outline">
            <span>Watch Film</span>
            <div class="play-icon">▶</div>
          </button>
        </div>

        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-num">500+</span>
            <span class="stat-label">Luxury Homes</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-num">12+</span>
            <span class="stat-label">Prime Cities</span>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="image-wrapper">
          <img :src="heroHouse" alt="Luxury Architecture" class="main-hero-img" />
          <div class="glass-overlay-card">
            <div class="user-avatars">
              <div class="avatar"></div>
              <div class="avatar"></div>
              <div class="avatar"></div>
              <span class="avatar-text">+4k Happy Clients</span>
            </div>
          </div>
        </div>
        <div class="floating-blob"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

.hero {
  min-height: 90vh;
  display: flex;
  align-items: center;
  background: #ffffff;
  padding: 120px 40px 60px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  overflow: hidden;
}

.hero-container {
  max-width: 1300px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 80px;
  align-items: center;
}

/* --- Left Content --- */
.hero-badge-container {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f1f5f9;
  padding: 8px 16px;
  border-radius: 100px;
  width: fit-content;
  margin-bottom: 25px;
}
.pulse-dot {
  width: 8px;
  height: 8px;
  background: #6366f1;
  border-radius: 50%;
  box-shadow: 0 0 0 rgba(99, 102, 241, 0.4);
  animation: pulse-ring 2s infinite;
}
@keyframes pulse-ring { 0% { box-shadow: 0 0 0 0px rgba(99, 102, 241, 0.7); } 100% { box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); } }
.hero-badge { font-size: 11px; font-weight: 800; color: #475569; letter-spacing: 1px; }

.hero-title {
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1.1;
  color: #0f172a;
  letter-spacing: -2px;
  margin-bottom: 20px;
}
.text-gradient {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-subtitle {
  font-size: 1.15rem;
  line-height: 1.6;
  color: #64748b;
  max-width: 540px;
  margin-bottom: 40px;
}

.hero-actions { display: flex; gap: 20px; margin-bottom: 50px; }
.btn-primary-glow {
  padding: 18px 36px;
  background: #0f172a;
  color: white;
  border: none;
  border-radius: 16px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
  box-shadow: 0 10px 20px rgba(15, 23, 42, 0.1);
}
.btn-primary-glow:hover { transform: translateY(-3px); background: #6366f1; box-shadow: 0 15px 30px rgba(99, 102, 241, 0.3); }

.btn-secondary-outline {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 36px;
  background: transparent;
  border: 2px solid #e2e8f0;
  border-radius: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
}
.btn-secondary-outline:hover { background: #f8fafc; border-color: #cbd5e1; }
.play-icon { width: 28px; height: 28px; background: #e0e7ff; color: #6366f1; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; }

.hero-stats { display: flex; align-items: center; gap: 30px; }
.stat-item { display: flex; flex-direction: column; }
.stat-num { font-size: 1.8rem; font-weight: 800; color: #0f172a; }
.stat-label { font-size: 12px; font-weight: 600; color: #94a3b8; text-transform: uppercase; }
.stat-divider { width: 1px; height: 40px; background: #e2e8f0; }

/* --- Right Visual --- */
.hero-visual { position: relative; }
.image-wrapper {
  position: relative;
  border-radius: 40px;
  overflow: hidden;
  box-shadow: 0 50px 100px -20px rgba(0,0,0,0.2);
  z-index: 2;
  aspect-ratio: 4/5;
}
.main-hero-img { width: 100%; height: 100%; object-fit: cover; }
.glass-overlay-card {
  position: absolute;
  bottom: 30px;
  left: 30px;
  right: 30px;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  padding: 20px;
  border-radius: 24px;
  border: 1px solid rgba(255,255,255,0.4);
}
.user-avatars { display: flex; align-items: center; gap: -10px; }
.avatar { width: 35px; height: 35px; border-radius: 50%; border: 3px solid white; background: #cbd5e1; margin-right: -12px; }
.avatar-text { margin-left: 25px; font-size: 13px; font-weight: 700; color: #1e293b; }

.floating-blob {
  position: absolute;
  top: -10%;
  right: -10%;
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1));
  filter: blur(60px);
  z-index: 1;
}

@media (max-width: 1024px) {
  .hero-container { grid-template-columns: 1fr; text-align: center; }
  .hero-badge-container, .hero-subtitle, .hero-actions, .hero-stats { margin-left: auto; margin-right: auto; }
  .hero-title { font-size: 3rem; }
  .hero-visual { display: none; }
}
</style>