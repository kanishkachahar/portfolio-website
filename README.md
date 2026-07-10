# Kanishka Chahar — Portfolio Website

A modern, dark-themed portfolio website built for data science and analytics roles. Features smooth animations, interactive charts, theme toggling, and clickable proof documents for certifications and achievements.

**Live at:** [kanishkachahar.info](https://kanishkachahar.info)

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework with App Router, SSR/SSG, and optimized builds |
| **TypeScript** | Type safety across all components |
| **Tailwind CSS 3** | Utility-first styling with custom theme via CSS variables |
| **Framer Motion** | Scroll-triggered animations and micro-interactions |
| **Recharts** | Interactive radar chart for skills visualization |
| **Vercel** | Hosting and deployment (connected to GitHub) |

---

## Project Structure

```
portfolio/
├── public/
│   ├── proofs/                  # Certificate & achievement proof documents
│   │   ├── campus-ambassador.png
│   │   ├── chegg-certificate.pdf
│   │   ├── coursera-*.pdf       # Individual Coursera course certificates
│   │   ├── deans-list-3rd-sem.pdf
│   │   ├── deans-list-4th-sem.pdf
│   │   ├── gen-ai-bootcamp.pdf
│   │   ├── general-secretary-year1.jpeg
│   │   ├── general-secretary-year2.jpeg
│   │   ├── iit-jam-scorecard.pdf
│   │   ├── iitm-data-science-gradesheet.pdf
│   │   ├── merit-scholarship.pdf
│   │   ├── nptel-r-software.pdf
│   │   ├── nptel-real-analysis.pdf
│   │   └── republic-day-ncc-certificate.pdf
│   └── Kanishka_Chahar_Resume.pdf   # Analytics resume (linked in navbar)
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind directives, CSS variables, custom classes
│   │   ├── layout.tsx           # Root layout with metadata, fonts, theme script
│   │   └── page.tsx             # Main page composing all sections
│   ├── components/
│   │   ├── Navbar.tsx           # Fixed navigation with numbered links + theme toggle
│   │   ├── Hero.tsx             # Animated intro with typing effect + profile photo
│   │   ├── About.tsx            # Bio section with terminal-style code card
│   │   ├── Skills.tsx           # Radar chart + categorized skill tags
│   │   ├── Achievements.tsx     # Recognition cards with labeled proof links
│   │   ├── Publications.tsx     # Springer publication with DOI link
│   │   ├── Projects.tsx         # Featured data analysis projects
│   │   ├── Experience.tsx       # Timeline layout with proof links
│   │   ├── Certifications.tsx   # Expandable IBM card + certification grid
│   │   ├── Contact.tsx          # Email, phone, LinkedIn, GitHub links
│   │   ├── Footer.tsx           # Simple footer
│   │   ├── SectionWrapper.tsx   # Reusable section container with padding
│   │   └── ThemeToggle.tsx      # Dark/light mode toggle with animation
│   └── lib/                     # (Reserved for utilities)
├── tailwind.config.ts           # Tailwind theme extending CSS variables
├── postcss.config.js            # PostCSS with Tailwind + Autoprefixer
├── tsconfig.json                # TypeScript config with path aliases (@/*)
├── next.config.js               # Next.js config (remote image patterns)
└── package.json                 # Dependencies and scripts
```

---

## Design Decisions

### Color System (CSS Variables)

The entire color palette uses CSS variables defined in `globals.css`, enabling seamless dark/light mode toggling without JavaScript re-renders:

```css
/* Dark mode (default) */
:root {
  --bg: #0a0a0f;          /* Near-black background */
  --surface: rgba(18, 18, 26, 0.8);  /* Glassmorphism card bg */
  --border: #1e1e2e;      /* Subtle card borders */
  --accent: #5f9af7;      /* Terminal blue — primary accent */
  --accent-dim: #4a8ae8;  /* Hover state */
  --text: #e0e0e0;        /* Primary text */
  --text-muted: #8892b0;  /* Secondary text */
  --card-text: #ffffff;   /* Headings */
}

/* Light mode */
.light {
  --bg: #f8f9fc;
  --surface: rgba(255, 255, 255, 0.8);
  --accent: #3b7dd8;      /* Deeper blue for contrast on white */
  --text: #1e293b;
  --card-text: #0f172a;
}
```

### Why Terminal Blue (`#5f9af7`)?

- Reads "technical" and "data" instantly to recruiters
- High contrast on dark backgrounds without being harsh
- Distinctive from the overused cyan/green developer portfolio palette

### Theme Toggle Logic

1. A `<script>` in `layout.tsx` runs before React hydration to check `localStorage` and add `.light` class — **prevents flash of wrong theme**
2. `ThemeToggle.tsx` manages state and toggles the class on `<html>`
3. All colors reference CSS variables, so the entire page reacts to the class change
4. Skill tags use a custom `.skill-tag` CSS class with explicit light/dark variants

### Glassmorphism Cards

```css
.glass-card {
  background: var(--surface);       /* Semi-transparent */
  backdrop-filter: blur(12px);      /* Frosted glass effect */
  border: 1px solid var(--border);  /* Subtle edge definition */
}
```

### Dot Pattern Background

A fixed, semi-transparent radial gradient pattern creates depth without distraction:
```css
.dot-pattern {
  background-image: radial-gradient(circle, var(--dot-color) 1px, transparent 1px);
  background-size: 24px 24px;
}
```

---

## Section Logic

### Hero
- **Typing animation**: Cycles through roles ("Data Scientist", "Data Analyst", "Mathematics Researcher") with a custom character-by-character effect using `useState` + `setTimeout`
- **Profile image**: Loaded from the Lovable CDN via Next.js `<Image>` with remote pattern configured in `next.config.js`
- **Glow animation**: CSS keyframe `pulse-glow` creates a breathing border effect around the photo

### About
- Left column: narrative text
- Right column: terminal-style code card showing a Python class definition — makes the "about" section visually interesting and signals technical identity

### Skills
- **Radar chart** (Recharts): Shows relative proficiency across 8 areas
- **Categorized tags**: 4 cards grouping skills by type (Languages, Libraries, Data Skills, Mathematics)
- Tags use the `.skill-tag` class which adapts between dark/light themes

### Achievements
- Uses a `ProofLink[]` array pattern — items with multiple proofs (Dean's List: Sem 3, Sem 4) render labeled links, while single-proof items show just an icon
- This avoids ambiguity when clicking

### Publications
- Dedicated section for research credibility
- Shows Springer metadata: published date, publisher badge, access count
- Author names with Kanishka highlighted in accent color
- Tech tags showing methods used
- Direct DOI link

### Certifications
- **IBM Data Science Certificate**: Expandable accordion with all 10 courses, each showing status (Completed/In Progress/Upcoming) and proof links for completed ones
- **Other certs**: Grid cards with individual proof links
- Uses Framer Motion's `AnimatePresence` for smooth expand/collapse

### Experience
- Timeline layout with a vertical line and dots
- Delhivery internship listed first (most recent/relevant)
- General Secretary shows year-wise labeled proof links: "2022–23 ↗" and "2023–24 ↗"
- Items without proof documents have no link icon

### Contact
- Grid of clickable cards (email, phone, LinkedIn, GitHub)
- Primary CTA: "Say Hello" mailto button

---

## Animations (Framer Motion)

Every section uses scroll-triggered animations via `whileInView`:

```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}      // Start invisible, shifted down
  whileInView={{ opacity: 1, y: 0 }}   // Animate in when visible
  viewport={{ once: true }}             // Only animate once
  transition={{ duration: 0.6 }}        // Smooth 600ms
/>
```

Staggered delays (`delay: i * 0.1`) create a cascading effect for lists.

---

## Proof Documents System

All certificates and proofs live in `public/proofs/` with clean filenames. The linking logic:

- **Single proof**: Shows a small external link icon (↗)
- **Multiple proofs**: Shows labeled links (e.g., "Sem 3 ↗", "Sem 4 ↗" or "2022–23 ↗", "2023–24 ↗")
- **No proof**: No icon shown

This approach lets recruiters verify claims instantly while keeping the UI clean.

---

## Responsive Design

- Mobile-first approach using Tailwind breakpoints (`sm:`, `md:`, `lg:`)
- Navbar collapses to hamburger menu on mobile with animated slide-down
- Grid layouts shift from multi-column to single-column on small screens
- Hero section stacks vertically on mobile

---

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Auto-detects Next.js — click Deploy
4. Add custom domain in Settings → Domains

### GoDaddy DNS Settings
| Type | Name | Value |
|------|------|-------|
| A | @ | `76.76.21.21` |
| CNAME | www | `cname.vercel-dns.com` |

DNS propagates in 5–30 minutes. Vercel auto-provisions SSL.

---

## File Naming Conventions

- Components: PascalCase (`Hero.tsx`, `ThemeToggle.tsx`)
- CSS: lowercase (`globals.css`)
- Proofs: kebab-case (`deans-list-3rd-sem.pdf`)
- Config files: lowercase with dots (`tailwind.config.ts`)

---

## Future Improvements

- [ ] Add more data science projects as they're completed
- [ ] Blog section for project walkthroughs
- [ ] Embedded Jupyter notebook previews
- [ ] Analytics (Vercel Web Analytics — free, privacy-friendly)
- [ ] Open Graph images for social sharing
