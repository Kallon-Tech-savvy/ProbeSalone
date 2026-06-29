# PROBE SALONE: ARCHITECTURAL MANDATE [CODE RED]
**Persona:** Principal Architect / Lead UX Director
**Status:** ACTIVE / UNCOMPROMISING

## EPIC 1: STRAPI REBOOT & SYSTEM ARCHITECTURE
### Infrastructure Strategy
- **Database:** PostgreSQL v15+ (Supabase) for ACID compliance and resilient relational modeling.
- **Hosting:** Strapi 5 deployed on Render/Railway with persistent volume storage for media (or S3/Cloudinary integration).
- **CI/CD:** GitHub Actions with automated staging/production pipelines. Zero-downtime deployments via blue-green strategy.

### Content Modeling (Resilient Schema)
- **Modular Components:** Use Dynamic Zones for all editorial content to allow "Page Builder" flexibility without code changes.
- **Strict Typing:** Every field must have validation. Slugs are auto-generated from titles.
- **Relational Integrity:** One-to-many relationships for Categories -> Profiles. Many-to-many for Challenges -> Partners.

### API Consumption
- **Protocol:** REST with specific `populate` parameters to prevent over-fetching.
- **Caching:** Cloudflare CDN edge caching for all `/api/` public endpoints.
- **Security:** Strict CORS policy. API tokens scoped by environment. Rate limiting enabled at the middleware level.

## EPIC 2: MOBILE-FIRST UX/UI DESIGN SYSTEM
### Grid & Fluidity
- **Grid:** 4-column layout (Mobile, 16px gutters) scaling to 12-column (Desktop, 32px gutters).
- **Typography:**
  - **Fluid Scale:** $y = mx + b$ implementation via CSS `clamp()`.
  - **Heads:** Sora (Variable). **Body:** Inter (Variable). **Editorial:** Georgia (Serif).
- **Tokens:** JSON-based design tokens for spacing (base-8), radius (12px, 24px, 40px), and colors.

### Visual Composure (Premium Standard)
- **Negative Space:** Minimum 80px vertical section spacing to ensure "Luxury/Premium" breathing room.
- **Elevation:** Subtle shadows (Layer 1: 0 4px 6px, Layer 2: 0 20px 40px) to establish hierarchy without visual clutter.
- **Accessibility:** WCAG 2.1 AA compliance required. Contrast ratios >= 4.5:1. Aria-labels on all interactive elements.

## EPIC 3: COMPONENT STANDARDIZATION & FRONTEND ARCHITECTURE
### Directory Structure (Atomic Design)
```
src/
  components/
    atoms/       # Buttons, Inputs, Icons (Pure, stateless)
    molecules/   # FormFields, CardSegments, NavItems
    organisms/   # Navbar, Footer, Hero, NominationForm
    templates/   # Page layouts (HomeTemplate, ProfileTemplate)
  hooks/         # Custom React hooks (useAuth, useIntersection)
  lib/           # Third-party wrappers (Supabase, Resend)
  store/         # Zustand global state definitions
```

### The "Standard Secure Component"
- **Anatomy:**
  1. **Prop Types:** Strict TypeScript interfaces.
  2. **Error Boundary:** Localized try/catch for rendering.
  3. **Loading State:** Built-in `<Skeleton />` variant.
  4. **Memoization:** `React.memo` by default for atoms.
- **State Management:** Zustand for global UI state (auth, modals, toast). Local state for forms and interactions.

## EPIC 4: THE "LIGHTNING FAST" PERFORMANCE MANDATE
### Rendering Strategy
- **SSG (Static Site Generation):** For Home, About, and landing pages.
- **ISR (Incremental Static Regeneration):** For Profiles and Stories (revalidate every 60s).
- **SSR (Server-Side Rendering):** For Auth-protected nomination views.

### Asset Optimization
- **Images:** Next/Image with AVIF support. Priority loading for Hero LCP.
- **Fonts:** Next/Font (Google) with local hosting and zero Layout Shift.
- **Bundling:** Dynamic imports for heavy components (e.g., multi-step forms).

---
**GOAL:** 100/100 Lighthouse Performance. 0.0 CLS. <1s LCP.
