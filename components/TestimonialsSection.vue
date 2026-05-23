<template>
  <section class="testimonials">
    <div class="container">
      <span class="section-eyebrow">Client Reviews</span>
      <h2 class="section-title">What Our <em>Travellers</em> Say</h2>

      <div class="grid">
        <div class="card" v-for="t in testimonials" :key="t.name">
          <div class="stars">★★★★★</div>
          <p class="text">"{{ t.text }}"</p>
          <div class="author">
            <div class="avatar">{{ t.name[0] }}</div>
            <div>
              <span class="name">{{ t.name }}</span>
              <span class="location">{{ t.location }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="google-row">
        <a
          href="https://www.google.com/search?q=united+royal+tours+and+travels+kashmir"
          target="_blank"
          class="google-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          See All Reviews on Google
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    name: 'Sejal Patil',
    location: 'Mumbai, India',
    text: 'My recent trip to Kashmir was nothing short of magical! From the moment I landed in Srinagar, I felt like I had entered another world. Kashmir is undoubtedly one of the most beautiful places in India. Special thanks to the coordinator for such flawless arrangements and an unforgettable experience.',
  },
  {
    name: 'Veles Nall',
    location: 'Delhi, India',
    text: 'Booked for my family trip to Kashmir covering Gulmarg, Sonmarg and Srinagar. Flawless and flexible planning by the team. Both the planner and our driver were wonderful, helpful gentlemen. Would recommend to anyone planning their Kashmir holidays!',
  },
  {
    name: 'Navin Baid',
    location: 'Bangalore, India',
    text: 'Amazing experience exploring Kashmir. The team gave the best suggestions wherever required and was very helpful throughout. Had a very nice and memorable trip. Would highly recommend to friends and family. Thank you so much!',
  },
]
</script>

<style scoped>
.testimonials {
  padding: 6rem 0;
  background: var(--cream);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin: 3rem 0 2rem;
}

.card {
  background: var(--white);
  padding: 2rem;
  border-bottom: 3px solid transparent;
  transition: border-color 0.3s;
}
.card:hover { border-color: var(--gold); }

.stars {
  color: var(--gold);
  font-size: 0.95rem;
  letter-spacing: 2px;
  margin-bottom: 1.1rem;
}

.text {
  font-size: 0.88rem;
  font-weight: 300;
  line-height: 1.85;
  color: var(--muted);
  font-style: italic;
  margin-bottom: 1.5rem;
}

.author {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--forest);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--gold-light);
  flex-shrink: 0;
}

.name {
  display: block;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--deep);
}
.location {
  display: block;
  font-size: 0.72rem;
  color: var(--muted);
}

.google-row { text-align: center; }

.google-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 2rem;
  border: 1px solid var(--deep);
  color: var(--deep);
  font-size: 0.82rem;
  font-weight: 400;
  letter-spacing: 0.06em;
  transition: all 0.3s;
}
.google-btn:hover {
  background: var(--deep);
  color: var(--snow);
}

@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
