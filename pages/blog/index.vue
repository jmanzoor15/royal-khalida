<template>
  <div>
    <AppNavbar />

    <section class="blog-hero">
      <div class="container">
        <span class="section-eyebrow">Royal Khalida</span>
        <h1 class="blog-hero-title">Travel Guides <em>&amp; Stories</em></h1>
        <p class="blog-hero-desc">Expert tips, destination guides and travel inspiration — straight from our Kashmir team.</p>
      </div>
    </section>

    <section class="blog-list">
      <div class="container">
        <div class="grid">
          <NuxtLink
            v-for="post in posts"
            :key="post.slug"
            :to="`/blog/${post.slug}`"
            class="card"
          >
            <div class="card-img">
              <img :src="post.image" :alt="post.title" loading="lazy">
              <span class="tag">{{ post.tag }}</span>
            </div>
            <div class="card-body">
              <span class="meta">{{ post.date }} · {{ post.readTime }}</span>
              <h2 class="post-title">{{ post.title }}</h2>
              <p class="excerpt">{{ post.excerpt }}</p>
              <span class="read-more">Read Article →</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="blog-cta">
      <div class="container">
        <h2>Ready to <em>Experience Kashmir?</em></h2>
        <p>Our team is just a WhatsApp away. Let us plan your perfect trip.</p>
        <a href="https://wa.me/916005069340?text=Hi%20Zeeshan!%20I%20read%20your%20blog%20and%20want%20to%20plan%20a%20Kashmir%20trip." target="_blank" class="cta-wa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Plan Your Trip with Zeeshan
        </a>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Travel Blog | Royal Khalida Tours & Travels',
  description: 'Kashmir and Ladakh travel guides, tips and destination stories from the Royal Khalida team.',
})

const U = (id) => `https://images.unsplash.com/photo-${id}?w=800&h=500&fit=crop&q=80&auto=format`

const posts = [
  {
    slug: 'winter-in-kashmir',
    title: 'Winter in Kashmir: A Magical Wonderland',
    excerpt: 'Snow-laden landscapes, frozen Dal Lake, powder-fresh Gulmarg slopes — discover why winter is Kashmir\'s most enchanting season.',
    tag: 'Travel',
    date: 'December 2024',
    readTime: '5 min read',
    image: U('1506905925346-21bda4d32df4'),
  },
  {
    slug: 'heritage-of-kashmir',
    title: 'Heritage of Kashmir: Food, Shrines & Shopping',
    excerpt: 'From the elaborate Wazwan feast to Mughal masterpiece gardens and fragrant saffron bazaars — Kashmir\'s culture is as rich as its scenery.',
    tag: 'Culture',
    date: 'October 2024',
    readTime: '6 min read',
    image: U('1542654650886-0b56f80e6413'),
  },
  {
    slug: 'gulmarg-gondola',
    title: 'Gulmarg Gondola: Asia\'s Highest Cable Car Ride',
    excerpt: 'Soaring to 13,780 feet above sea level, the Gulmarg Gondola offers some of the most jaw-dropping Himalayan panoramas on Earth.',
    tag: 'Adventure',
    date: 'April 2025',
    readTime: '4 min read',
    image: U('1527004013197-933c4bb611b3'),
  },
  {
    slug: 'top-10-places-kashmir',
    title: 'Top 10 Places to Visit in Kashmir',
    excerpt: 'Dal Lake, Gulmarg, Pahalgam, Sonamarg and beyond — your definitive guide to Kashmir\'s most spectacular destinations.',
    tag: 'Guide',
    date: 'March 2025',
    readTime: '8 min read',
    image: U('1469474968028-56623f02e42e'),
  },
]
</script>

<style scoped>
/* Hero */
.blog-hero {
  padding: 9rem 0 4rem;
  background: var(--deep);
  text-align: center;
}
.blog-hero .section-eyebrow { color: var(--gold-light); }
.blog-hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 300;
  color: var(--snow);
  margin: 0.5rem 0 1rem;
}
.blog-hero-title em { font-style: italic; color: var(--gold-light); }
.blog-hero-desc {
  font-size: 0.95rem;
  font-weight: 300;
  color: rgba(255,255,255,0.55);
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.8;
}

/* Grid */
.blog-list { padding: 5rem 0; background: var(--white); }

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.card { display: flex; flex-direction: column; overflow: hidden; transition: transform 0.3s; }
.card:hover { transform: translateY(-4px); }

.card-img {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
}
.card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.card:hover .card-img img { transform: scale(1.05); }

.tag {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: var(--gold);
  color: white;
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 0.28rem 0.65rem;
}

.card-body { padding: 1.4rem 0 0; flex: 1; display: flex; flex-direction: column; }

.meta {
  display: block;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 0.5rem;
}

.post-title {
  font-family: var(--font-serif);
  font-size: 1.4rem;
  font-weight: 400;
  color: var(--deep);
  line-height: 1.3;
  margin-bottom: 0.6rem;
}

.excerpt {
  font-size: 0.88rem;
  font-weight: 300;
  color: var(--muted);
  line-height: 1.8;
  margin-bottom: 1rem;
  flex: 1;
}

.read-more {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--gold);
}

/* Bottom CTA */
.blog-cta {
  padding: 5rem 0;
  background: var(--cream);
  text-align: center;
}
.blog-cta h2 {
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 300;
  color: var(--deep);
  margin-bottom: 0.8rem;
}
.blog-cta h2 em { font-style: italic; color: var(--moss); }
.blog-cta p {
  font-size: 0.9rem;
  color: var(--muted);
  font-weight: 300;
  margin-bottom: 2rem;
}
.cta-wa {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.9rem 2.2rem;
  background: var(--wa);
  color: white;
  font-size: 0.85rem;
  font-weight: 500;
  border-radius: 2px;
  transition: opacity 0.3s;
}
.cta-wa:hover { opacity: 0.88; }

@media (max-width: 700px) {
  .grid { grid-template-columns: 1fr; }
}
</style>
