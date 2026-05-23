<template>
  <section id="tours" class="packages">
    <div class="container">
      <span class="section-eyebrow">Our Packages</span>
      <h2 class="section-title">Curated Kashmir &amp; <em>Ladakh</em> Tours</h2>
      <p class="section-sub">All packages include hotels, private transfers &amp; meals. Free Shikara ride on every Kashmir package. Land packages — flights booked separately.</p>

      <!-- Tab Switcher -->
      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="['tab', { active: activeTab === tab.id }]"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Cards Grid -->
      <transition name="fade" mode="out-in">
        <div class="grid" :key="activeTab">
          <div
            v-for="pkg in activePackages"
            :key="pkg.id"
            class="card"
          >
            <div class="card-img">
              <img :src="pkg.image" :alt="pkg.name" loading="lazy">
              <span v-if="pkg.badge" class="badge">{{ pkg.badge }}</span>
            </div>
            <div class="card-body">
              <span class="duration">{{ pkg.duration }}</span>
              <h3 class="pkg-name">{{ pkg.name }}</h3>
              <ul class="includes">
                <li v-for="inc in pkg.includes" :key="inc">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  {{ inc }}
                </li>
              </ul>
              <div class="card-footer">
                <div class="price-wrap">
                  <span v-if="pkg.price" class="price">{{ pkg.price }}</span>
                  <span v-else class="price-ask">Ask for Best Price</span>
                  <span v-if="pkg.priceNote" class="price-note">{{ pkg.priceNote }}</span>
                </div>
                <div class="card-actions">
                  <a :href="waLink(pkg.name)" target="_blank" class="btn-wa-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp
                  </a>
                  <a href="tel:+916005069340" class="btn-call-sm">Call</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </section>
</template>

<script setup>
const activeTab = ref('kashmir')

const tabs = [
  { id: 'kashmir', label: '🏔 Kashmir Packages' },
  { id: 'ladakh',  label: '🏜 Leh Ladakh Packages' },
]

// All images: Unsplash free CDN — no hotlink issues, auto-formatted
const U = (id, w = 800, h = 500) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`

const kashmirPackages = [
  {
    id: 'k1',
    duration: '3 Nights / 4 Days',
    name: 'Sweet & Short Kashmir Tour',
    price: 'AED 299',
    priceNote: 'per person',
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Free Shikara Ride'],
    image: U('1501854140801-50d01698950b'), // mountain lake — Dal Lake feel
    badge: 'Best Value',
  },
  {
    id: 'k2',
    duration: '4 Nights / 5 Days',
    name: 'Classic Kashmir Getaway',
    price: 'AED 399',
    priceNote: 'per person',
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Free Shikara Ride'],
    image: U('1434394354979-a235cd36269d'), // valley reflection — garden/meadow
    badge: 'Popular',
  },
  {
    id: 'k3',
    duration: '5 Nights / 6 Days',
    name: 'Heavenly Retreat Package',
    price: 'AED 499',
    priceNote: 'per person',
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Free Shikara Ride'],
    image: U('1527004013197-933c4bb611b3'), // misty river valley — Pahalgam
    badge: null,
  },
  {
    id: 'k4',
    duration: '6 Nights / 7 Days',
    name: 'Complete Kashmir Delight',
    price: null,
    priceNote: null,
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Free Shikara Ride'],
    image: U('1469474968028-56623f02e42e'), // lush green mountain valley
    badge: 'Best Seller',
  },
  {
    id: 'k5',
    duration: '7 Nights / 8 Days',
    name: 'Honeymoon Package',
    price: null,
    priceNote: null,
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Shikara Ride', 'Honeymoon Incl.'],
    image: U('1519681393784-d120267933ba'), // stars over snowy peaks — romantic
    badge: 'Romantic',
  },
  {
    id: 'k6',
    duration: '7 Nights / 8 Days',
    name: 'Winter in Kashmir',
    price: null,
    priceNote: null,
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Free Shikara Ride'],
    image: U('1506905925346-21bda4d32df4'), // snow-capped peaks — Gulmarg
    badge: 'Winter Special',
  },
]

const ladakhPackages = [
  {
    id: 'l1',
    duration: '5 Nights / 6 Days',
    name: 'Mystical Ladakh Escape',
    price: 'AED 449',
    priceNote: 'per person',
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Oxygen Cylinder', 'ILP Permit'],
    image: U('1464822759023-fed622ff2c3b'), // arid rocky peaks — Ladakh feel
    badge: 'Best Value',
  },
  {
    id: 'l2',
    duration: '6 Nights / 7 Days',
    name: 'Majestic Ladakh Escape',
    price: 'AED 699',
    priceNote: 'per person',
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Oxygen Cylinder', 'ILP Permit'],
    image: U('1486870591958-9b9d0d1dda99'), // vast mountain valley — Nubra
    badge: 'Popular',
  },
  {
    id: 'l3',
    duration: '7 Nights / 8 Days',
    name: 'Grand Ladakh Odyssey',
    price: 'AED 999',
    priceNote: 'per person',
    includes: ['Hotels', 'Transfer Taxi', 'Meals', 'Oxygen Cylinder', 'ILP Permit'],
    image: U('1449136139840-a9fce5f4c4a5'), // dramatic highland panorama
    badge: 'Best Seller',
  },
  {
    id: 'l4',
    duration: '7 Nights / 8 Days',
    name: 'Ladakh Bike Trip',
    price: null,
    priceNote: null,
    includes: ['Hotels', 'Bike Rental', 'Meals', 'May – September'],
    image: U('1558618666-fcd25c85cd64'), // motorcycle on mountain road
    badge: 'Adventure',
  },
]

const activePackages = computed(() =>
  activeTab.value === 'kashmir' ? kashmirPackages : ladakhPackages
)

const waLink = (name) =>
  `https://wa.me/916005069340?text=${encodeURIComponent(`Hi Zeeshan! I'm interested in the ${name} package. Please share more details.`)}`
</script>

<style scoped>
.packages {
  padding: 6rem 0;
  background: var(--white);
}

.section-sub {
  font-size: 0.88rem;
  font-weight: 300;
  color: var(--muted);
  margin-top: 1rem;
  max-width: 620px;
  line-height: 1.7;
}

.tabs {
  display: flex;
  gap: 0;
  margin: 2.5rem 0;
  border-bottom: 2px solid var(--cream-dark);
}

.tab {
  padding: 0.8rem 2rem;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--muted);
  cursor: pointer;
  transition: all 0.3s;
}
.tab.active {
  color: var(--deep);
  font-weight: 500;
  border-bottom-color: var(--gold);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.card {
  border: 1px solid var(--cream-dark);
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  background: var(--white);
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 14px 40px rgba(15,35,24,0.12);
}

.card-img {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}
.card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}
.card:hover .card-img img { transform: scale(1.05); }

.badge {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  background: var(--gold);
  color: white;
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 0.28rem 0.65rem;
}

.card-body { padding: 1.3rem; }

.duration {
  display: block;
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.35rem;
}

.pkg-name {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 400;
  color: var(--deep);
  margin-bottom: 0.9rem;
  line-height: 1.3;
}

.includes {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.9rem;
  margin-bottom: 1.1rem;
}
.includes li {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.74rem;
  color: var(--muted);
}
.includes svg { color: var(--moss); flex-shrink: 0; }

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid var(--cream-dark);
  gap: 0.5rem;
  flex-wrap: wrap;
}

.price {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--deep);
  display: block;
}
.price-ask {
  font-size: 0.78rem;
  font-style: italic;
  color: var(--muted);
}
.price-note {
  display: block;
  font-size: 0.62rem;
  color: var(--muted);
}

.card-actions { display: flex; gap: 0.5rem; }

.btn-wa-sm {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.5rem 0.9rem;
  background: var(--wa);
  color: white;
  font-size: 0.74rem;
  font-weight: 500;
  border-radius: 2px;
  transition: opacity 0.3s;
}
.btn-wa-sm:hover { opacity: 0.88; }

.btn-call-sm {
  padding: 0.5rem 0.85rem;
  border: 1px solid var(--cream-dark);
  color: var(--muted);
  font-size: 0.74rem;
  border-radius: 2px;
  transition: all 0.3s;
}
.btn-call-sm:hover { border-color: var(--gold); color: var(--gold); }

/* Fade transition */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s; }
.fade-enter-from, .fade-leave-to       { opacity: 0; }

@media (max-width: 900px) {
  .grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 580px) {
  .grid { grid-template-columns: 1fr; }
  .tab  { padding: 0.7rem 1rem; font-size: 0.78rem; }
}
</style>
