<script setup lang="ts">
import heroHouse from "../assets/hero-house.jpg";
</script>

<template>
  <section class="hero">
    <div class="hero-image-wrapper">
      <img :src="heroHouse" alt="Luxury Home" />
      <div class="hero-gradient"></div>
    </div>

    <div class="hero-content">
      <div class="hero-badge">TRUSTED BY 500+ FAMILIES</div>
      <h1>Elevate Your <br /><span class="text-highlight">Living Standards</span></h1>
      <p>Discover hand-picked premium properties curated specifically for modern luxury living.</p>
      
      <div class="hero-actions">
        <button class="btn-primary">Explore Houses</button>
        <button class="btn-outline">Our Services</button>
      </div>
    </div>
  </section>
</template>