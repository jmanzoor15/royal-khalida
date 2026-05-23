# Royal Khalida Tours & Travels — Nuxt 3 Website

## 🚀 Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → Open http://localhost:3000

# 3. Build for production
npm run generate
```

---

## 📁 Project Structure

```
royal-khalida/
├── nuxt.config.ts          ← Google Fonts, SEO meta
├── app.vue                 ← Root wrapper
├── assets/css/main.css     ← CSS variables, global styles
├── pages/index.vue         ← Main landing page + floating WhatsApp button
└── components/
    ├── AppNavbar.vue        ← Fixed nav, transparent → frosted on scroll
    ├── HeroSection.vue      ← Full-screen hero + quick enquiry form
    ├── PackagesSection.vue  ← Kashmir & Ladakh packages (tab switcher)
    ├── ItinerarySection.vue ← Day-by-day itineraries
    ├── WhyChooseUs.vue      ← 4 trust features
    ├── TestimonialsSection.vue ← Customer reviews
    ├── BlogSection.vue      ← Travel blog cards
    ├── ContactSection.vue   ← Enquiry form + WhatsApp CTA
    └── AppFooter.vue        ← Full footer
```

---

## 📸 Images

Images are pulled from **unitedroyaltours.com** via direct URL.

If any images appear broken (due to hotlink protection), download them and place in `public/images/`, then update the URLs in the components.

---

## 📞 Contact Details Used

- **WhatsApp / Phone:** +91 60050 69340
- **Name:** Zeeshan
- **Email:** info@royalkhalida.com
- **Location:** Fujairah, UAE

---

## 🎨 Design Tokens

```css
--deep:       #0f2318   /* Very dark forest green (backgrounds) */
--forest:     #1c4030   /* Dark green */
--moss:       #2d6048   /* Mid green (checkmarks, accents) */
--gold:       #b8923a   /* Primary gold (badges, highlights) */
--gold-light: #d4ae6a   /* Light gold (dark backgrounds) */
--cream:      #f5efe6   /* Warm cream (section backgrounds) */
--wa:         #25d366   /* WhatsApp green */
```

Fonts: **Cormorant Garamond** (headings) + **DM Sans** (body)

---

## ✏️ Quick Customisations

| Task | File |
|------|------|
| Change prices | `components/PackagesSection.vue` → `kashmirPackages` / `ladakhPackages` array |
| Add a package | Same file, add an object to the array |
| Change hero image | `components/HeroSection.vue` → `heroBg` const |
| Edit itineraries | `components/ItinerarySection.vue` → `itineraries` array |
| Update contact info | `components/ContactSection.vue` + `components/AppFooter.vue` |
| Add your logo | Replace the text logo in `components/AppNavbar.vue` with an `<img>` tag |

---

## 🌐 Deployment

```bash
# Static hosting (Netlify / Vercel / Hostinger)
npm run generate
# Upload the .output/public/ folder
```
