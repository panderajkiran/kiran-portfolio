# Personal Portfolio – Project Plan

B.Tech Data Science Student | Aspiring Full Stack Developer

---

## 0. Project Overview

### 0.1 Goal

Create a premium, modern portfolio website that communicates:

- Academic excellence  
- Consistency and discipline  
- Technical growth mindset  
- Professional maturity  
- Leadership and communication skills  

Positioning: **Creative** developer + **professional** engineer, with clean and minimal UI, soft 3D depth, and subtle, controlled animations [web:6][web:9].

---

## 1. Tech Stack & Architecture

### 1.1 Core Stack

- Framework: Next.js (App Router) or React + Vite (if you want simpler setup)
- Styling: Tailwind CSS (for rapid iteration, responsive design, and glassmorphism utilities) [web:7]
- 3D / Graphics: Three.js (abstract meshes)  
- Animation:
  - Framer Motion for page + component animations
  - GSAP or react-three-fiber for scroll-based Three.js animation
- Icons: Lucide/Phosphor/Font Awesome
- Forms:
  - EmailJS / Resend / Formspree for contact form handling
- Deployment:
  - Vercel (preview deployments + production) [web:2]

### 1.2 Project Structure (High-Level)

- `/app` or `/src`
  - `layout.tsx` / `App.tsx` – global layout, fonts, theme
  - `page.tsx` / `Home.tsx` – main one-page portfolio
- `/components`
  - `Navbar.tsx`
  - `Hero.tsx`
  - `About.tsx`
  - `EducationTimeline.tsx`
  - `Skills.tsx`
  - `Projects.tsx`
  - `Achievements.tsx`
  - `Contact.tsx`
  - `ThreeBackground.tsx`
  - `SectionWrapper.tsx` (common padding, max-width, id for scroll)
- `/styles`
  - `globals.css` (base styles, gradients, scroll behavior)
- `/data`
  - `education.ts`
  - `skills.ts`
  - `projects.ts`
  - `achievements.ts`
- `/public`
  - `profile.jpg`
  - `project-*.png`

---

## 2. Global Design System

### 2.1 Layout & Grid

- Max content width: 1100–1200px
- Page padding: 1.5rem mobile, 3rem+ desktop
- Section spacing:
  - Vertical padding: 4–6rem between sections
  - Consistent section titles with same style

### 2.2 Color Palette

- Background:
  - Deep navy: `#050816`
  - Dark blue: `#030712`
- Accents:
  - Soft violet: `#7c3aed`
  - Soft blue: `#38bdf8`
- Surface (glass cards):
  - `rgba(15, 23, 42, 0.6)` with backdrop blur and subtle border [web:7]
- Text:
  - Primary: `#e5e7eb`
  - Muted: `#9ca3af`
  - Accent text: palette accents

### 2.3 Typography

- Heading font: strong, geometric (e.g., Poppins, Sora)
- Body font: clean sans (e.g., Inter, DM Sans)
- Hierarchy:
  - H1: Hero name (3–4rem)
  - H2: Section titles (2–2.5rem)
  - H3: Card titles (1.25–1.5rem)
  - Body: 0.95–1rem

### 2.4 Global Effects

- Glassmorphism:
  - `backdrop-filter: blur(16px)`
  - `background: rgba(15, 23, 42, 0.55)`
  - `border: 1px solid rgba(148, 163, 184, 0.25)` [web:7][web:10][web:13]
- Shadows:
  - Soft: `0 18px 45px rgba(15, 23, 42, 0.7)`
- Border radius:
  - 18–22px for major cards
  - 9999px for pills
- Motion:
  - Default transition: `all 200–300ms ease-out`
  - Reduce motion respect: handle `prefers-reduced-motion`

---

## 3. Navigation & Page Flow

### 3.1 Sections (Order)

1. Hero
2. About
3. Education
4. Skills
5. Projects
6. Achievements & Leadership
7. Contact

### 3.2 Navbar

- Sticky top nav with glass background
- Links:
  - Home, About, Education, Skills, Projects, Achievements, Contact
- Interaction:
  - Smooth scroll to each section with easing
  - Active link highlighting based on scroll position

---

## 4. Hero Section – Implementation Plan

### 4.1 Layout

- Full viewport height (`min-h-screen`)
- Two layers:
  - Content layer (centered vertically and horizontally in a max-width container)
  - Background layer (Three.js canvas, gradient overlay)

### 4.2 Background

- Animated gradient:
  - Linear gradient from deep navy to soft violet/blue, subtle animation using CSS keyframes [web:6][web:9]
- Three.js:
  - Abstract mesh (e.g., low-poly blob, smooth shape)
  - Soft rotation, minimal speed, low opacity
  - Positioned behind text with low contrast

### 4.3 Content

- Name (H1)
- Subheading: `B.Tech Data Science Student | Aspiring Full Stack Developer`
- Statement (2–3 lines) – as provided
- Buttons:
  - Primary: “View My Work” → scroll to Projects
  - Secondary: “Connect With Me” → scroll to Contact
- Scroll indicator:
  - Small animated chevron at bottom with subtle bounce

### 4.4 Animation Details

- On load (Framer Motion):
  - Headline: fade in + slide up (0.3s delay)
  - Subheading & statement: staggered fade-up
  - Buttons: scale-in with slight delay
- Three.js:
  - Continuous slow rotation
  - Light float (sinusoidal movement on y-axis)
- Scroll:
  - Smooth scrolling to sections
  - Slight parallax on background gradient / 3D mesh

---

## 5. About Me Section

### 5.1 Layout

- Two-column layout (desktop):
  - Left: profile image inside glass card with subtle border/glow
  - Right: text content on another glass card
- Mobile:
  - Stacked: image first, then text
- Effects:
  - Parallax on image container on scroll (small movement)
  - Glassmorphism background

### 5.2 Content Blocks

1. Intro paragraphs – use your provided text (lightly formatted).
2. Key Highlights – bullet list.
3. Career Vision – short paragraph, maybe a highlighted card.

### 5.3 Animation

- Section fade-up when entering viewport
- Bullet points:
  - Staggered reveal (Framer Motion variants)
- Image:
  - Slight hover scale/tilt (3D tilt limited to avoid looking “flashy”)

---

## 6. Education Section (Timeline)

### 6.1 Layout

- Vertical timeline centered
- Card items:
  - Alternate left/right on desktop
  - Single column on mobile
- Components:
  - Vertical line (pseudo-element background)
  - Circular nodes for each education milestone
  - Card with title, metadata, bullet points

### 6.2 Entries

1. B.Tech – Data Science (Current)
2. Diploma – Computer Science Engineering
3. Sri Vijaya Sai High School

Use your exact content in structured bullet points under each.

### 6.3 Animation

- Vertical line:
  - Grow animation on scroll (height from 0 → 100% as section enters viewport)
- Cards:
  - Slide in from left/right depending on side
  - Hover: slight lift and shadow intensification

---

## 7. Skills Section

### 7.1 Layout

- Section header + short description
- Grid of skill category cards:
  - Programming Languages
  - Web Technologies
  - Database & Data
  - Concepts & Tools

Inside each card, display tags/pills for each skill.

### 7.2 Visual Style

- Glass cards with soft 3D tilt on hover
- Minimal icons (e.g., Java, JS, database, git)
- Soft glowing border on hover (accent color)

### 7.3 Animation

- Fade-up as section appears
- Cards:
  - Slight scaling and tilt on hover
  - Use mouse position for subtle tilt effect

---

## 8. Projects Section

### 8.1 Layout

- Featured project at top (full width, slightly larger card)
- Remaining projects in responsive grid (2–3 columns desktop, 1 column mobile)

### 8.2 Featured Project

- Web-Based Energy Analysis System (Next.js + Node.js)
  - Large hero-like card with:
    - Title + stack badges
    - Short description
    - Key features bullet list
    - “View Details” button (modal) and optional “GitHub” / “Live Demo”

### 8.3 Other Projects

Cards for:

- Student Data Management System (DBMS Project)
- Student Performance Analysis System (R)
- Stock Exchange Simulation (Java Swing)
- Chatbot (Diploma Mini Project)

Each card:

- Title
- Tech stack pills
- Short 2–3 line description
- “Learn more” or icon for modal

### 8.4 Modal Details

Modal includes:

- Problem statement
- Your role
- Tech used
- Features
- Learning outcomes

### 8.5 Animation

- Project cards fade-up with staggered delay
- Hover:
  - Zoom-in effect on thumbnail
  - Shadow increase
- Modal:
  - Scale + fade in center

---

## 9. Achievements & Leadership Section

### 9.1 Layout

- Centered section title + subtitle
- Grid/list of cards grouped by type:
  - Certifications
  - Consistency & Growth
  - Leadership & Volunteering
  - School Achievements

### 9.2 Card Content

- Each card:
  - Icon at top (certificate, growth, leadership, award)
  - Short heading
  - 2–3 bullet lines summarizing achievement

### 9.3 Effects

- Minimal floating animation on icons (slow up/down)
- Cards with subtle hover lift
- Background remains clean and not overloaded

---

## 10. Contact Section

### 10.1 Layout

- Full-width section with soft animated gradient background
- Centered content:
  - Heading: “Let’s Connect”
  - Short message (your provided text)
  - Primary CTA button: “Let’s Connect” → scroll to/contact form or open email
  - Secondary CTA: “View LinkedIn” → external link

### 10.2 Form (Optional)

- Fields:
  - Name
  - Email
  - Message
- Submission:
  - Integrate with EmailJS / Resend / Formspree
- Validation:
  - Basic client-side validation

### 10.3 Animation

- Fade-up reveal when section enters viewport
- Buttons:
  - Scale and color change on hover
- Smooth transitions for focus states (focus ring with accent color)

---

## 11. Three.js & Animation Constraints

### 11.1 Three.js Usage Rules

Use only for:

- Hero background abstract mesh
- Subtle floating shapes (e.g., blurred spheres, simple geometry)
- Depth illusion via lighting and gradients

Avoid:

- Heavy particle systems
- High-poly models
- Flashy neon or rapidly changing colors
- Overlapping 3D elements with text

### 11.2 Performance Considerations

- Use simple geometries and low poly counts
- Limit animation intensity and frame updates
- Pause or reduce animations when tab not active
- Lazy load Three.js component for hero only [web:12]

---

## 12. Accessibility & Performance

### 12.1 Accessibility

- Color contrast:
  - Ensure readable contrast between text and gradient/glass backgrounds [web:6]
- Keyboard navigation:
  - All interactive elements focusable
  - Visible focus styles
- Reduced motion:
  - Respect `prefers-reduced-motion` to disable heavy animations

### 12.2 Performance

- Optimize images (Next.js image component or compressed assets)
- Lazy-load:
  - Three.js hero component
  - Project images and modals
- Minimize JS:
  - Keep animation logic clean and efficient
  - Avoid unnecessary re-renders

---

## 13. Content & Copy Tasks

### 13.1 Finalize Text

- Refine all given content into:
  - Short, strong headings
  - 2–3 line descriptions per card
- Ensure tone is:
  - Professional but warm
  - Confident without exaggeration

### 13.2 Links & Metadata

- Add:
  - Resume link (PDF)
  - GitHub profile
  - LinkedIn profile
  - Email
- SEO:
  - Title: “Your Name | B.Tech Data Science | Aspiring Full Stack Developer”
  - Meta description: 150–160 characters summarizing profile
  - Open Graph tags for better link previews

---

## 14. Implementation Roadmap

### 14.1 Phase 1 – Setup

- Initialize project (Next.js or React)
- Setup Tailwind CSS
- Configure global layout, fonts, theme
- Create base sections with placeholder content

### 14.2 Phase 2 – Structure & Data

- Build all section components with static content
- Extract repeated content into `/data` files
- Implement smooth scroll and navbar

### 14.3 Phase 3 – Styling & Glassmorphism

- Apply global colors, typography
- Add glassmorphism cards for About, Skills, Projects, Achievements [web:7][web:10][web:13]
- Tune spacing and responsiveness

### 14.4 Phase 4 – Animations & Three.js

- Add Framer Motion animations per section
- Implement Three.js hero background with abstract mesh
- Add hover/tilt effects to cards

### 14.5 Phase 5 – Contact & Integrations

- Implement contact CTA or form
- Integrate email service if using form
- Add external links (GitHub, LinkedIn, etc.)

### 14.6 Phase 6 – Polish & Deployment

- Accessibility and performance passes
- Mobile and tablet testing
- Deploy to Vercel with custom domain (optional) [web:2]
- Add analytics (optional, e.g., Vercel Analytics or Plausible)

---

## 15. Content Checklist

- [ ] Hero: Name, title, statement, CTAs, 3D background
- [ ] About: Photo, academic narrative, highlights, career vision
- [ ] Education: Timeline with 3 entries
- [ ] Skills: Categories + tags
- [ ] Projects: Featured + 4 others with clear descriptions
- [ ] Achievements & Leadership: Cards grouped by type
- [ ] Contact: CTA + form or email + LinkedIn
- [ ] SEO: Title, description, Open Graph
- [ ] Responsiveness and accessibility
