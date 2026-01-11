# Balkar Link - Inclusive Link-in-Bio Platform

A modern, accessible link-in-bio SaaS platform built with Next.js, TypeScript, and Tailwind CSS. Designed with accessibility-first principles for all users, especially creators with disabilities.

## Features

- ✨ Modern dark theme with high contrast
- ♿ Full accessibility support (WCAG 2.1 AA compliant)
- 🔗 Unlimited links management
- 🎨 Customizable themes
- 📱 Mobile-first responsive design
- ⌨️ Complete keyboard navigation
- 🔒 Secure authentication
- 🎯 Clean, intuitive dashboard

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React hooks + context
- **API:** External backend integration

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A backend API (configure via environment variables)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd balkar-link
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create environment file:
```bash
cp .env.local.example .env.local
```

4. Update `.env.local` with your API base URL:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

5. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
balkar-link/
├── app/
│   ├── (auth)/              # Authentication pages
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── (public)/            # Public pages
│   │   ├── page.tsx         # Landing page
│   │   └── [username]/      # Public profile
│   ├── dashboard/           # Dashboard pages
│   │   ├── profile/
│   │   ├── links/
│   │   ├── appearance/
│   │   ├── accessibility/
│   │   └── billing/
│   └── layout.tsx
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Toggle.tsx
│   └── layout/              # Layout components
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       ├── Sidebar.tsx
│       └── Topbar.tsx
├── lib/
│   ├── api.ts              # API client
│   ├── auth.ts             # Authentication helpers
│   └── constants.ts        # App constants
└── styles/
    └── globals.css         # Global styles
```

## Pages

### Public Pages
- `/` - Landing page with features and pricing
- `/[username]` - Public profile page

### Authentication
- `/login` - Sign in page
- `/register` - Sign up page
- `/forgot-password` - Password reset

### Dashboard
- `/dashboard` - Overview
- `/dashboard/profile` - Edit profile
- `/dashboard/links` - Manage links
- `/dashboard/appearance` - Theme customization
- `/dashboard/accessibility` - Accessibility settings
- `/dashboard/billing` - Subscription management

## Accessibility Features

- Full keyboard navigation support
- Screen reader compatible (ARIA labels and semantic HTML)
- High contrast mode
- Adjustable font sizes
- Reduced motion support
- Text-only mode
- Clear focus indicators

## API Integration

The frontend expects a backend API with these endpoints:

### Auth
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/forgot-password` - Password reset

### User
- `GET /user/profile` - Get user profile
- `PUT /user/profile` - Update user profile

### Links
- `GET /links` - Get user links
- `POST /links` - Create new link
- `PUT /links/:id` - Update link
- `DELETE /links/:id` - Delete link

### Public
- `GET /public/:username` - Get public profile

## Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
vercel deploy
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For support, email support@balkar.link or open an issue in the repository.
