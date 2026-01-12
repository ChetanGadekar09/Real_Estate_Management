<script setup lang="ts">
/* ✅ SMOOTH SCROLL HANDLER */
const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;

  const yOffset = -90; // offset for fixed navbar
  const y =
    el.getBoundingClientRect().top + window.pageYOffset + yOffset;

  window.scrollTo({ top: y, behavior: "smooth" });
};
</script>

<template>
  <nav class="main-nav">
    <div class="nav-inner">
      <div class="brand-side">
        <div class="logo-sq">G</div>
        <div class="brand-names">
          <span class="top-name">
            GROWTH <span class="purp">CATALYSTS</span>
          </span>
          <span class="btm-name">PREMIUM REAL ESTATE</span>
        </div>
      </div>

      <div class="links-side">
        <!-- ✅ HOME -->
        <a href="#" @click.prevent="scrollToSection('home')">HOME</a>

        <!-- ✅ LISTINGS -->
        <a href="#" @click.prevent="scrollToSection('listings')">
          LISTINGS
        </a>

        <!-- ✅ CONTACT -->
        <a href="#" @click.prevent="scrollToSection('contact')">
          CONTACT
        </a>

        <router-link to="/admin/login" class="partner-pill">
          Partner Portal ↗
        </router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.main-nav {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  padding: 15px 0;
  border-bottom: 1px solid #f1f5f9;
}

.nav-inner {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand-side {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-sq {
  width: 36px;
  height: 36px;
  background: #0f172a;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-weight: 900;
}

.brand-names {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.top-name {
  font-weight: 800;
  font-size: 14px;
  letter-spacing: -0.5px;
}

.purp {
  color: #6366f1;
}

.btm-name {
  font-size: 9px;
  color: #94a3b8;
  font-weight: 700;
  letter-spacing: 1px;
}

.links-side {
  display: flex;
  align-items: center;
  gap: 35px;
}

.links-side a {
  text-decoration: none;
  color: #475569;
  font-weight: 700;
  font-size: 13px;
  transition: 0.2s;
  cursor: pointer;
}

.links-side a:hover {
  color: #6366f1;
}

.partner-pill {
  background: #f1f5f9;
  padding: 8px 16px;
  border-radius: 100px;
}
</style>
