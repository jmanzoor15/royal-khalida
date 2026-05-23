<template>
  <nav :class="['navbar', { scrolled }]">
    <div class="nav-inner container">

      <a href="#" class="nav-logo">
        <img src="/logo.png" alt="Royal Khalida Tours & Travels" class="logo-img">
      </a>

      <ul class="nav-links" :class="{ open: mobileOpen }">
        <li><a href="#tours"     @click="mobileOpen = false">Tours</a></li>
        <li><a href="#itinerary" @click="mobileOpen = false">Itinerary</a></li>
        <li><a href="#why"       @click="mobileOpen = false">Why Us</a></li>
        <li><a href="#blog"      @click="mobileOpen = false">Blog</a></li>
        <li><a href="#contact"   @click="mobileOpen = false">Contact</a></li>
      </ul>

      <div class="nav-right">
        <a href="https://wa.me/916005069340" target="_blank" class="nav-wa">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          WhatsApp Zeeshan
        </a>
        <button class="hamburger" @click="mobileOpen = !mobileOpen" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>

    </div>
  </nav>
</template>

<script setup>
const scrolled   = ref(false)
const mobileOpen = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 60
  }, { passive: true })
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  transition: background 0.4s, box-shadow 0.4s;
}
.navbar.scrolled {
  background: rgba(250,248,245,0.97);
  backdrop-filter: blur(14px);
  box-shadow: 0 1px 0 rgba(0,0,0,0.07);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding-top: 0.6rem;
  padding-bottom: 0.6rem;
}

/* Logo */
.nav-logo { display: flex; align-items: center; }
.logo-img {
  height: 64px;
  width: auto;
  object-fit: contain;

  filter: drop-shadow(0 1px 6px rgba(0,0,0,0.4));
  transition: filter 0.4s;
}
.scrolled .logo-img {
  filter: none;
}

/* Links */
.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}
.nav-links a {
  font-size: 0.78rem;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.85);
  transition: color 0.3s;
}
.scrolled .nav-links a { color: var(--muted); }
.nav-links a:hover      { color: var(--gold-light) !important; }

/* Right side */
.nav-right { display: flex; align-items: center; gap: 1rem; }

.nav-wa {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 1.1rem;
  background: var(--wa);
  color: white;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 2px;
  transition: opacity 0.3s;
}
.nav-wa:hover { opacity: 0.88; }

.hamburger {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}
.hamburger span {
  display: block;
  width: 22px;
  height: 1.5px;
  background: var(--snow);
  transition: background 0.4s;
}
.scrolled .hamburger span { background: var(--deep); }

@media (max-width: 900px) {
  .nav-links {
    display: none;
    position: absolute;
    top: 100%; left: 0; right: 0;
    background: var(--white);
    flex-direction: column;
    padding: 1.5rem 2rem;
    gap: 1rem;
    box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  }
  .nav-links.open { display: flex; }
  .nav-links a    { color: var(--muted) !important; }
  .hamburger      { display: flex; }
  .logo-img       { height: 52px; }
}
</style>
