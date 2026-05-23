<template>
  <section id="contact" class="contact">
    <div class="container">
      <span class="section-eyebrow">Get In Touch</span>
      <h2 class="section-title">Plan Your <em>Dream</em> Journey</h2>

      <div class="contact-grid">

        <!-- Left: Info -->
        <div class="contact-info">
          <p class="intro">
            Tell us your travel dates and we'll craft a perfect Kashmir or Ladakh itinerary for you.
            Zeeshan personally responds to every enquiry — usually within a few hours.
          </p>

          <a
            href="https://wa.me/916005069340?text=Hi%20Zeeshan!%20I%20want%20to%20plan%20a%20Kashmir%20trip."
            target="_blank"
            class="wa-block"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <div>
              <span class="wa-label">Chat on WhatsApp</span>
              <span class="wa-number">+91 60050 69340 · Zeeshan</span>
            </div>
            <svg class="wa-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>

          <div class="details">
            <div class="detail-row">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 12 19.79 19.79 0 011.65 3.44 2 2 0 013.62 1.25h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.91 8.84a16 16 0 006.29 6.29l.92-.92a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              <div>
                <span class="d-label">Phone / WhatsApp</span>
                <a href="tel:+916005069340" class="d-value">+91 60050 69340</a>
              </div>
            </div>
            <div class="detail-row">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <div>
                <span class="d-label">Email</span>
                <span class="d-value">info@royalkhalida.com</span>
              </div>
            </div>
            <div class="detail-row">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <div>
                <span class="d-label">Address</span>
                <span class="d-value">Batwara, Srinagar, Kashmir 190004</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Form -->
        <form class="contact-form" @submit.prevent="submitForm">
          <div class="form-row">
            <div class="fg">
              <label>Full Name *</label>
              <input type="text" v-model="form.name" placeholder="Your name" required>
            </div>
            <div class="fg">
              <label>WhatsApp Number *</label>
              <input type="tel" v-model="form.phone" placeholder="+971 or +91 ..." required>
            </div>
          </div>
          <div class="fg">
            <label>Email Address</label>
            <input type="email" v-model="form.email" placeholder="you@example.com">
          </div>
          <div class="form-row">
            <div class="fg">
              <label>Travel Date</label>
              <input type="date" v-model="form.date">
            </div>
            <div class="fg">
              <label>No. of Travellers</label>
              <select v-model="form.pax">
                <option>1 Person</option>
                <option>2 People</option>
                <option>3–5 People</option>
                <option>6–10 People</option>
                <option>10+ People</option>
              </select>
            </div>
          </div>
          <div class="fg">
            <label>Preferred Package</label>
            <select v-model="form.pkg">
              <option>Sweet &amp; Short Kashmir (3N/4D)</option>
              <option>Classic Kashmir Getaway (4N/5D)</option>
              <option>Heavenly Retreat (5N/6D)</option>
              <option>Complete Kashmir Delight (6N/7D)</option>
              <option>Honeymoon Package (7N/8D)</option>
              <option>Winter in Kashmir</option>
              <option>Mystical Ladakh Escape (5N/6D)</option>
              <option>Grand Ladakh Odyssey (7N/8D)</option>
              <option>Custom Package</option>
            </select>
          </div>
          <div class="fg">
            <label>Message</label>
            <textarea v-model="form.message" rows="3" placeholder="Tell us your travel preferences, budget or any questions…"></textarea>
          </div>
          <button type="submit" :class="['submit-btn', { sent }]">
            <svg v-if="!sent" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {{ sent ? '✓ Opening WhatsApp…' : 'Send Enquiry via WhatsApp' }}
          </button>
        </form>

      </div>
    </div>
  </section>
</template>

<script setup>
const sent = ref(false)

const form = reactive({
  name: '',
  phone: '',
  email: '',
  date: '',
  pax: '2 People',
  pkg: 'Classic Kashmir Getaway (4N/5D)',
  message: '',
})

const submitForm = () => {
  const txt = [
    `Hi Zeeshan! I'd like to plan a Kashmir trip.`,
    ``,
    `Name: ${form.name}`,
    `WhatsApp: ${form.phone}`,
    form.email  ? `Email: ${form.email}`         : '',
    form.date   ? `Travel Date: ${form.date}`     : '',
    `Travellers: ${form.pax}`,
    `Package: ${form.pkg}`,
    form.message ? `Message: ${form.message}`    : '',
  ].filter(Boolean).join('\n')

  window.open(`https://wa.me/916005069340?text=${encodeURIComponent(txt)}`, '_blank')
  sent.value = true
  setTimeout(() => { sent.value = false }, 4000)
}
</script>

<style scoped>
.contact {
  padding: 6rem 0;
  background: var(--white);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 5rem;
  margin-top: 3rem;
  align-items: start;
}

.intro {
  font-size: 0.9rem;
  font-weight: 300;
  line-height: 1.9;
  color: var(--muted);
  margin-bottom: 2rem;
}

/* WhatsApp block */
.wa-block {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem 1.4rem;
  background: #e8f9ee;
  border: 1px solid rgba(37,211,102,0.25);
  color: #1a8c3a;
  margin-bottom: 2rem;
  transition: background 0.3s;
}
.wa-block:hover { background: #d4f5e1; }
.wa-arrow { margin-left: auto; opacity: 0.5; }

.wa-label {
  display: block;
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 500;
}
.wa-number {
  display: block;
  font-family: var(--font-serif);
  font-size: 1.1rem;
  color: var(--deep);
  margin-top: 0.1rem;
}

/* Details */
.details { display: flex; flex-direction: column; gap: 1rem; }

.detail-row {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
}
.detail-row svg { color: var(--gold); margin-top: 2px; flex-shrink: 0; }

.d-label {
  display: block;
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  font-weight: 500;
}
.d-value {
  display: block;
  font-size: 0.88rem;
  color: var(--text);
  font-weight: 300;
}

/* Form */
.contact-form {
  background: var(--cream);
  padding: 2.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.fg { margin-bottom: 1.2rem; }

.fg label {
  display: block;
  font-size: 0.65rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--muted);
  font-weight: 500;
  margin-bottom: 0.4rem;
}

.fg input,
.fg select,
.fg textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--white);
  border: 1px solid transparent;
  font-size: 0.88rem;
  color: var(--text);
  outline: none;
  transition: border-color 0.3s;
  appearance: none;
  resize: none;
}
.fg input:focus,
.fg select:focus,
.fg textarea:focus { border-color: var(--gold); }

.submit-btn {
  width: 100%;
  padding: 1rem;
  background: var(--deep);
  color: white;
  border: none;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background 0.3s;
  margin-top: 0.4rem;
}
.submit-btn:hover  { background: var(--gold); }
.submit-btn.sent   { background: var(--moss); }

@media (max-width: 860px) {
  .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
  .form-row     { grid-template-columns: 1fr; }
}
</style>
