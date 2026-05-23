<template>
  <section id="blog" class="blog">
    <div class="container">
      <span class="section-eyebrow">Stories &amp; Tips</span>
      <h2 class="section-title">Travel <em>Guides</em> &amp; Insights</h2>
      <p class="section-sub">Expert tips, destination guides and travel inspiration — straight from our Kashmir team.</p>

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
            <h3 class="post-title">{{ post.title }}</h3>
            <p class="excerpt">{{ post.excerpt }}</p>
            <span class="read-more">Read Article →</span>
          </div>
        </NuxtLink>
      </div>

      <div class="all-blogs-row">
        <NuxtLink to="/blog" class="all-blogs-btn">View All Articles →</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
const U = (id, w = 450, h = 300) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`

const posts = [
  {
    slug: 'winter-in-kashmir',
    title: 'Winter in Kashmir: A Magical Wonderland',
    excerpt: 'Snow-laden landscapes, frozen Dal Lake, powder-fresh Gulmarg slopes — discover why winter is Kashmir\'s most enchanting season.',
    tag: 'Travel',
    image: U('1506905925346-21bda4d32df4'),
  },
  {
    slug: 'heritage-of-kashmir',
    title: 'Heritage of Kashmir: Food, Shrines & Shopping',
    excerpt: 'From the elaborate Wazwan feast to Mughal masterpiece gardens and fragrant saffron bazaars — Kashmir\'s culture is extraordinary.',
    tag: 'Culture',
    image: U('1542654650886-0b56f80e6413'),
  },
  {
    slug: 'gulmarg-gondola',
    title: 'Gulmarg Gondola: Asia\'s Highest Cable Car',
    excerpt: 'Soaring to 13,780 feet, the Gulmarg Gondola offers some of the most jaw-dropping Himalayan panoramas on Earth.',
    tag: 'Adventure',
    image: U('1527004013197-933c4bb611b3'),
  },
  {
    slug: 'top-10-places-kashmir',
    title: 'Top 10 Places to Visit in Kashmir',
    excerpt: 'Dal Lake, Gulmarg, Pahalgam, Sonamarg and more — your definitive guide to Kashmir\'s unmissable destinations.',
    tag: 'Guide',
    image: U('1469474968028-56623f02e42e'),
  },
]
</script>

<style scoped>
.blog { padding: 6rem 0; background: var(--white); }

.section-sub {
  font-size: 0.88rem;
  font-weight: 300;
  color: var(--muted);
  margin-top: 0.8rem;
  max-width: 520px;
  line-height: 1.7;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;
}

.card { display: flex; flex-direction: column; overflow: hidden; transition: transform 0.3s; }
.card:hover { transform: translateY(-4px); }

.card-img { position: relative; aspect-ratio: 3/2; overflow: hidden; }
.card-img img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.card:hover .card-img img { transform: scale(1.06); }

.tag {
  position: absolute; top: 0.85rem; left: 0.85rem;
  background: var(--gold); color: white;
  font-size: 0.6rem; font-weight: 500;
  letter-spacing: 0.12em; text-transform: uppercase;
  padding: 0.25rem 0.6rem;
}

.card-body { padding: 1.1rem 0 0; flex: 1; display: flex; flex-direction: column; }

.post-title {
  font-family: var(--font-serif);
  font-size: 1.1rem; font-weight: 400;
  color: var(--deep); line-height: 1.3;
  margin-bottom: 0.5rem;
}

.excerpt {
  font-size: 0.78rem; font-weight: 300;
  color: var(--muted); line-height: 1.75;
  margin-bottom: 0.8rem; flex: 1;
}

.read-more { font-size: 0.75rem; color: var(--gold); font-weight: 500; }

.all-blogs-row { text-align: center; margin-top: 3rem; }
.all-blogs-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.8rem 2rem;
  border: 1px solid var(--deep);
  color: var(--deep);
  font-size: 0.82rem;
  font-weight: 400;
  letter-spacing: 0.06em;
  transition: all 0.3s;
}
.all-blogs-btn:hover { background: var(--deep); color: var(--snow); }

@media (max-width: 900px) { .grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 480px) { .grid { grid-template-columns: 1fr; } }
</style>
