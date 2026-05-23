<template>
  <section id="itinerary" class="itin-section">
    <div class="container">
      <span class="section-eyebrow">Day by Day</span>
      <h2 class="section-title">Sample <em>Itineraries</em></h2>

      <div class="itin-tabs">
        <button
          v-for="(it, i) in itineraries"
          :key="i"
          :class="['itab', { active: activeIdx === i }]"
          @click="activeIdx = i"
        >
          {{ it.title }}
        </button>
      </div>

      <div class="itin-body">
        <!-- Days -->
        <div class="days">
          <div
            v-for="(day, di) in itineraries[activeIdx].days"
            :key="di"
            class="day"
          >
            <div class="day-num">Day {{ di + 1 }}</div>
            <div class="day-content">
              <h4 class="day-title">{{ day.title }}</h4>
              <p class="day-desc">{{ day.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <aside class="itin-aside">
          <div class="aside-card">
            <h4 class="aside-heading">Package Includes</h4>
            <ul class="inc-list">
              <li v-for="inc in itineraries[activeIdx].includes" :key="inc">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                {{ inc }}
              </li>
            </ul>
            <a
              :href="waLink(itineraries[activeIdx].title)"
              target="_blank"
              class="aside-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book This Tour
            </a>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup>
const activeIdx = ref(0)

const itineraries = [
  {
    title: '6N/7D Kashmir Tour',
    includes: ['Airport Pickup & Drop', 'Dal Lake Houseboat Stay', 'Hotel Accommodation', 'Daily Breakfast & Dinner', 'Private AC Vehicle', 'Free Shikara Ride', 'All Sightseeing'],
    days: [
      { title: 'Arrival in Srinagar', desc: 'Airport pickup and transfer to heritage houseboat on Dal Lake. Evening shikara ride and welcome dinner on the lake.' },
      { title: 'Srinagar Sightseeing', desc: 'Visit Mughal Gardens — Shalimar Bagh, Nishat Bagh, Chashme Shahi. Hazratbal Shrine, Shankaracharya Temple and local market shopping at Lal Chowk.' },
      { title: 'Sonamarg Day Trip', desc: 'Full day excursion to Sonamarg — Meadow of Gold. Visit Thajiwas Glacier, optional pony rides available. Return to Srinagar for dinner.' },
      { title: 'Gulmarg Excursion', desc: 'Day trip to Gulmarg. Enjoy the Gondola cable car ride to Phase 1 & 2. Explore the famous golf course and snow-covered meadows. Return to Srinagar.' },
      { title: 'Pahalgam Transfer', desc: 'Transfer to Pahalgam — Valley of Shepherds. Visit Aru Valley, Betaab Valley and Chandanwari. Check-in at riverside hotel.' },
      { title: 'Pahalgam – Srinagar', desc: 'Morning at Pahalgam, optional Baisaran meadow visit. Return to Srinagar in the afternoon. Wazwan dinner and souvenir shopping at Suffering Moses.' },
      { title: 'Departure', desc: 'Post-breakfast check-out. Transfer to Srinagar Airport. Fond farewell from paradise!' },
    ],
  },
  {
    title: '5N/6D Ladakh Tour',
    includes: ['Airport Pickup & Drop', 'Hotel Accommodation', 'Daily Breakfast & Dinner', 'Private AC Vehicle', 'Oxygen Cylinder', 'ILP Permit', 'All Sightseeing'],
    days: [
      { title: 'Arrival in Leh', desc: 'Arrive at Kushok Bakula Airport (3,500m). Complete rest for acclimatization — very important at high altitude. Short evening stroll to Leh Market.' },
      { title: 'Leh Local Sightseeing', desc: 'Visit Shanti Stupa, Leh Palace, Leh Market, Spituk Monastery and the Hall of Fame Museum. Early night for next day\'s long drive.' },
      { title: 'Leh – Nubra Valley', desc: 'Drive via world-famous Khardung La Pass (5,359m). Visit Diskit Monastery and Hunder Sand Dunes. Unforgettable double-hump Bactrian camel ride. Overnight in Nubra.' },
      { title: 'Nubra – Pangong Lake', desc: 'Drive to the breathtaking Pangong Tso Lake (4,350m) — famous from the film 3 Idiots. Witness the dramatically colour-changing lake at sunset. Overnight near the lake.' },
      { title: 'Pangong – Leh', desc: 'Morning at the lake for sunrise photography. Return to Leh via Chang La Pass. Free evening for souvenir shopping.' },
      { title: 'Departure', desc: 'Early morning airport transfer. Farewell from the Land of High Passes — Julley!' },
    ],
  },
  {
    title: '3N/4D Pilgrimage Tour',
    includes: ['Hotel Accommodation in Jammu', 'Daily Breakfast', 'All Transfers', 'Vaishno Devi Guided Trek', 'Patnitop Excursion'],
    days: [
      { title: 'Arrival in Jammu', desc: 'Pickup from Jammu Airport or Railway Station. Check-in at hotel. Evening visit to Raghunath Temple and Bahu Fort.' },
      { title: 'Vaishno Devi Darshan', desc: 'Early morning transfer to Katra (base camp). Trek / pony / battery car to the sacred Vaishno Devi Shrine (14 km trek). Complete darshan and return to hotel.' },
      { title: 'Patnitop Excursion', desc: 'Day trip to the beautiful hill station of Patnitop at 1,700m — lush meadows, pine forests and snow in winter. Return to Jammu for the night.' },
      { title: 'Departure', desc: 'Post-breakfast drop at Jammu Airport or Railway Station. May Mata bless your journey!' },
    ],
  },
]

const waLink = (title) =>
  `https://wa.me/916005069340?text=${encodeURIComponent(`Hi Zeeshan! I'm interested in the ${title} package. Please share details and pricing.`)}`
</script>

<style scoped>
.itin-section {
  padding: 6rem 0;
  background: var(--cream);
}

.itin-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 2.5rem 0;
}

.itab {
  padding: 0.65rem 1.4rem;
  background: var(--white);
  border: 1px solid var(--cream-dark);
  font-size: 0.82rem;
  color: var(--muted);
  cursor: pointer;
  transition: all 0.3s;
}
.itab.active {
  background: var(--deep);
  border-color: var(--deep);
  color: var(--snow);
}

.itin-body {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 3rem;
  align-items: start;
}

.days { display: flex; flex-direction: column; }

.day {
  display: flex;
  gap: 1.5rem;
  padding: 1.4rem 0;
  border-bottom: 1px solid var(--cream-dark);
}
.day:last-child { border-bottom: none; }

.day-num {
  width: 58px;
  font-size: 0.65rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 500;
  flex-shrink: 0;
  padding-top: 0.15rem;
}

.day-title {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 400;
  color: var(--deep);
  margin-bottom: 0.3rem;
}
.day-desc {
  font-size: 0.84rem;
  font-weight: 300;
  color: var(--muted);
  line-height: 1.75;
}

/* Sidebar */
.itin-aside { position: sticky; top: 100px; }

.aside-card {
  background: var(--white);
  padding: 1.6rem;
  border-top: 3px solid var(--gold);
}

.aside-heading {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 400;
  color: var(--deep);
  margin-bottom: 1rem;
}

.inc-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}
.inc-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.82rem;
  color: var(--muted);
  line-height: 1.4;
}
.inc-list svg { color: var(--moss); margin-top: 2px; flex-shrink: 0; }

.aside-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.85rem;
  background: var(--wa);
  color: white;
  font-size: 0.82rem;
  font-weight: 500;
  transition: opacity 0.3s;
}
.aside-btn:hover { opacity: 0.88; }

@media (max-width: 768px) {
  .itin-body { grid-template-columns: 1fr; }
  .itin-aside { position: static; }
}
</style>
