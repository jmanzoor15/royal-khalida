<template>
  <section id="why" class="why">
    <div class="container">
      <span class="section-eyebrow" style="color: var(--gold-light)">Why Book With Us</span>
      <h2 class="section-title" style="color: var(--snow); margin-bottom: 3rem;">
        Your Trusted Kashmir <em style="color: var(--gold-light)">Partner</em>
      </h2>
      <div class="why-grid">
        <div class="why-card" v-for="item in items" :key="item.title">
          <div class="why-icon" v-html="item.icon"></div>
          <h3 class="why-title">{{ item.title }}</h3>
          <p class="why-text">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  {
    title: 'Personalised Itineraries',
    text: 'Every trip is crafted specifically for you — your dates, your budget, your pace. No generic packages.',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  },
  {
    title: 'Expert Local Knowledge',
    text: 'Born and bred in Kashmir. We know every hidden gem, the best seasons, and how to make your trip extraordinary.',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
  },
  {
    title: 'Hassle-Free Travel',
    text: 'Visa guidance, airport transfers, hotel bookings, sightseeing — we handle every detail so you simply enjoy.',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  },
  {
    title: 'Trusted & Transparent',
    text: 'No hidden charges, no surprises. Clear pricing, honest advice, and 2,400+ satisfied travellers since 2009.',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  },
]
</script>

<style scoped>
.why {
  padding: 6rem 0;
  background: var(--deep);
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: rgba(255,255,255,0.06);
}

.why-card {
  background: var(--deep);
  padding: 2.5rem 2rem;
  transition: background 0.3s;
}
.why-card:hover { background: rgba(255,255,255,0.03); }

.why-icon {
  color: var(--gold-light);
  margin-bottom: 1.5rem;
}

.why-title {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 400;
  color: var(--snow);
  margin-bottom: 0.8rem;
}

.why-text {
  font-size: 0.82rem;
  font-weight: 300;
  color: rgba(255,255,255,0.45);
  line-height: 1.85;
}

@media (max-width: 768px) {
  .why-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 480px) {
  .why-grid { grid-template-columns: 1fr; }
}
</style>
