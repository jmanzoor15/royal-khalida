<template>
  <section class="hero">
    <div
      class="hero-bg"
      :style="{ backgroundImage: `url(${heroBg})` }"
    ></div>
    <div class="hero-overlay"></div>

    <div class="hero-content container">
      <!-- Left: Text -->
      <div class="hero-text">
        <span class="hero-eyebrow">Travel Like Royalty · Batwara, Srinagar, Kashmir</span>
        <h1 class="hero-title">
          Heaven on Earth<br>
          <em>Awaits You</em>
        </h1>
        <p class="hero-desc">
          Experience hassle-free journeys to Kashmir &amp; Ladakh with locally tailored expertise.
          Kashmir's most trusted travel partner — now serving the UAE.
        </p>
        <div class="hero-btns">
          <a href="https://wa.me/916005069340?text=Hi%20Zeeshan!%20I%20want%20to%20book%20a%20Kashmir%20tour." target="_blank" class="hero-btn-wa">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book on WhatsApp
          </a>
          <a href="#tours" class="hero-btn-ghost">Explore Packages ↓</a>
        </div>
      </div>

      <!-- Right: Quick Enquiry Form -->
      <div class="hero-form">
        <h3 class="form-heading">Quick Enquiry</h3>
        <form @submit.prevent="submitForm">
          <div class="field">
            <input type="text" v-model="form.name" placeholder="Your Name *" required>
          </div>
          <div class="field">
            <input type="tel" v-model="form.phone" placeholder="WhatsApp Number *" required>
          </div>
          <div class="field">
            <input type="date" v-model="form.date" title="Travel Date">
          </div>
          <div class="field">
            <select v-model="form.pkg">
              <option value="">Select Package</option>
              <option>Sweet &amp; Short Kashmir (3N/4D)</option>
              <option>Classic Kashmir Getaway (4N/5D)</option>
              <option>Heavenly Retreat (5N/6D)</option>
              <option>Complete Kashmir Delight (6N/7D)</option>
              <option>Honeymoon Package (7N/8D)</option>
              <option>Winter in Kashmir</option>
              <option>Ladakh Escape (5N/6D)</option>
              <option>Grand Ladakh Odyssey (7N/8D)</option>
              <option>Custom Package</option>
            </select>
          </div>
          <div class="field">
            <input type="number" v-model="form.pax" placeholder="No. of Travellers" min="1">
          </div>
          <button type="submit" class="form-submit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Send Enquiry via WhatsApp
          </button>
        </form>
      </div>
    </div>

    <!-- Stats Bar -->
    <div class="hero-stats">
      <div class="stat" v-for="s in stats" :key="s.label">
        <span class="stat-num">{{ s.num }}</span>
        <span class="stat-label">{{ s.label }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
const heroBg = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=1080&fit=crop&q=85&auto=format'

const stats = [
  { num: '2,400+', label: 'Happy Travellers' },
  { num: '15+',    label: 'Years Experience' },
  { num: '30+',    label: 'Tour Packages' },
  { num: '100%',   label: 'Personalised' },
]

const form = reactive({ name: '', phone: '', date: '', pkg: '', pax: '' })

const submitForm = () => {
  const msg = encodeURIComponent(
    `Hi Zeeshan! I'd like to enquire about a Kashmir trip.\n\nName: ${form.name}\nPhone: ${form.phone}\nTravel Date: ${form.date || 'TBD'}\nPackage: ${form.pkg || 'TBD'}\nNo. of Travellers: ${form.pax || 'TBD'}`
  )
  window.open(`https://wa.me/916005069340?text=${msg}`, '_blank')
}
</script>

<style scoped>
.hero {
  min-height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  animation: zoomBg 22s ease-in-out infinite alternate;
}
@keyframes zoomBg {
  from { transform: scale(1); }
  to   { transform: scale(1.07); }
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(10,20,14,0.78) 0%,
    rgba(10,20,14,0.45) 55%,
    rgba(10,20,14,0.62) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 1;
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 3rem;
  align-items: center;
  padding-top: 9rem;
  padding-bottom: 4rem;
}

.hero-eyebrow {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-light);
  margin-bottom: 1.2rem;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(3rem, 6vw, 5.5rem);
  font-weight: 300;
  line-height: 1.05;
  color: var(--snow);
  margin-bottom: 1.5rem;
}
.hero-title em { font-style: italic; color: var(--gold-light); }

.hero-desc {
  font-size: 0.95rem;
  font-weight: 300;
  line-height: 1.85;
  color: rgba(255,255,255,0.72);
  max-width: 480px;
  margin-bottom: 2.5rem;
}

.hero-btns { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }

.hero-btn-wa {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.8rem;
  background: var(--wa);
  color: white;
  font-size: 0.82rem;
  font-weight: 500;
  border-radius: 2px;
  transition: opacity 0.3s;
}
.hero-btn-wa:hover { opacity: 0.88; }

.hero-btn-ghost {
  font-size: 0.85rem;
  color: rgba(255,255,255,0.65);
  letter-spacing: 0.05em;
  transition: color 0.3s;
}
.hero-btn-ghost:hover { color: var(--gold-light); }

/* Enquiry Form */
.hero-form {
  background: rgba(250,248,245,0.97);
  padding: 2rem;
  border-top: 3px solid var(--gold);
  backdrop-filter: blur(4px);
}

.form-heading {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--deep);
  margin-bottom: 1.4rem;
}

.field { margin-bottom: 0.85rem; }

.field input,
.field select {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--cream);
  border: 1px solid transparent;
  font-size: 0.88rem;
  color: var(--text);
  outline: none;
  transition: border-color 0.3s;
  appearance: none;
}
.field input:focus,
.field select:focus { border-color: var(--gold); }

.form-submit {
  width: 100%;
  padding: 0.9rem;
  background: var(--wa);
  color: white;
  border: none;
  font-size: 0.85rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: opacity 0.3s;
}
.form-submit:hover { opacity: 0.88; }

/* Stats */
.hero-stats {
  position: relative;
  z-index: 1;
  background: rgba(12,28,18,0.94);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
}

.stat {
  flex: 1;
  max-width: 220px;
  text-align: center;
  padding: 1.5rem 1rem;
  border-right: 1px solid rgba(255,255,255,0.07);
}
.stat:last-child { border-right: none; }

.stat-num {
  display: block;
  font-family: var(--font-serif);
  font-size: 2.2rem;
  font-weight: 600;
  color: var(--gold-light);
}
.stat-label {
  display: block;
  font-size: 0.65rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.4);
  margin-top: 0.2rem;
}

@media (max-width: 960px) {
  .hero-content { grid-template-columns: 1fr; padding-top: 7rem; }
  .hero-form { display: none; }
  .hero-stats { flex-wrap: wrap; }
  .stat { min-width: 45%; }
}
</style>
