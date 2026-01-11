You are a senior frontend engineer.

Build a frontend-only SaaS web application for an inclusive Link-in-Bio platform.
The product is similar to lynk.id, but with a dark theme and accessibility-first design.

────────────────────────
TECH STACK
────────────────────────
- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- State: React hooks + context (no heavy state library)
- API: External backend (use env-based API base URL)
- Auth: Token-based (frontend only)
- Deployment-ready

────────────────────────
DESIGN & STYLE
────────────────────────
- Dark mode by default
- Clean, modern SaaS style
- Inspired by lynk.id layout & clarity
- High contrast, readable typography
- Large clickable areas
- Accessibility-first:
  - Keyboard navigable
  - Clear focus states
  - No hover-only interactions
  - ARIA-friendly markup

Color direction:
- Background: dark slate / charcoal
- Primary: green / teal accent
- Text: off-white / gray
- Card-based layout

────────────────────────
PAGES REQUIRED
────────────────────────

1. Landing Page (/)
- Navbar:
  - Logo
  - Pricing
  - FAQ
  - Sign In
  - Sign Up (CTA button)
- Hero section:
  - Headline: inclusive & creator-focused
  - Subheadline
  - Username input preview (domain/username)
  - Primary CTA
- Features section:
  - Simple icons + text
  - Accessibility emphasis
- Pricing preview (Free / Disability / Premium)
- Footer

2. Authentication
- /login
- /register
- /forgot-password
- Clean, minimal forms
- Error handling UI

3. Dashboard (CMS Frontend)
Route group: /dashboard

Layout:
- Sidebar (collapsible):
  - Profile
  - Links
  - Appearance
  - Accessibility
  - Billing
- Topbar:
  - User menu
  - Logout

Pages:
- /dashboard/profile
  - Edit name
  - Bio
  - Avatar upload UI
- /dashboard/links
  - CRUD links:
    - Title
    - URL
    - Active toggle
  - Reorder links (up/down buttons)
- /dashboard/appearance
  - Theme preset (limited)
- /dashboard/accessibility
  - Font size toggle
  - High contrast toggle
  - Text-only mode
- /dashboard/billing
  - Current plan
  - Upgrade CTA

4. Public Profile Page
Route:
- /[username]

Features:
- Avatar
- Name & bio
- List of links (button style)
- Mobile-first layout
- Accessible by keyboard & screen reader

────────────────────────
FOLDER STRUCTURE
────────────────────────

Use a clean, scalable structure:

/app
  /(public)
    page.tsx            // Landing page
    [username]/page.tsx // Public profile
  /(auth)
    login/page.tsx
    register/page.tsx
    forgot-password/page.tsx
  /dashboard
    layout.tsx
    page.tsx
    profile/page.tsx
    links/page.tsx
    appearance/page.tsx
    accessibility/page.tsx
    billing/page.tsx

/components
  /ui
    Button.tsx
    Input.tsx
    Card.tsx
    Toggle.tsx
  /layout
    Navbar.tsx
    Footer.tsx
    Sidebar.tsx
    Topbar.tsx

/lib
  api.ts        // API fetch wrapper
  auth.ts       // auth helpers
  constants.ts

/styles
  globals.css

────────────────────────
ENV & CONFIG
────────────────────────
- Use NEXT_PUBLIC_API_BASE_URL
- No backend logic inside frontend
- Mock API responses if needed

────────────────────────
COMPONENT RULES
────────────────────────
- Strong typing
- Reusable UI components
- Minimal inline logic
- Accessible HTML semantics
- Tailwind utility-based styling

────────────────────────
GOAL
────────────────────────
Produce clean, maintainable, production-ready frontend code that:
- Is easy to extend
- SaaS-ready
- Inclusive by default
- Matches modern creator platforms
