# Enterprise Business Data - Professional Website

A modern, enterprise-grade website for a Workday consulting firm. Built with Next.js, TypeScript, and Tailwind CSS with a focus on trust, clarity, and reducing risk.

## Design Philosophy

- **Clean, Professional Theme**: White backgrounds with subtle purple accents
- **Minimal Animation**: Smooth transitions without excessive motion
- **Executive-Friendly**: Clear language, strong hierarchy, trustworthy presentation
- **Enterprise Focus**: Designed to convey stability, experience, and risk reduction

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for subtle animations
- **Lucide React** for icons

## Pages

1. **Home** - Hero, services, differentiators, industries, CTA
2. **About Us** - Company overview, approach, values
3. **Services** - 5 enterprise services (no grant services)
   - Workday Implementation
   - Testing & Validation
   - Audit & Compliance
   - Optimization & Advisory
   - Managed Services
4. **Industries** - 5 key industries with challenges and solutions
   - Enterprise Organizations
   - Higher Education
   - Healthcare
   - Financial Services
   - Public Sector
5. **Why EBD** - 20+ years experience, proven methodologies
6. **Contact** - Professional contact form with validation

## Key Features

- ✅ Clean white theme with purple accents
- ✅ Smooth scroll and minimal animations
- ✅ Fully responsive design
- ✅ Accessible with proper ARIA labels
- ✅ SEO optimized
- ✅ Contact form with client-side validation
- ✅ Enterprise-focused content and tone

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
ebd-website-v2/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page with form
│   ├── industries/        # Industries page
│   ├── services/          # Services page
│   ├── why-ebd/           # Why EBD page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── SectionHeader.tsx
├── public/               # Static assets
│   └── logo.png         # Company logo
└── tailwind.config.ts   # Tailwind configuration
```

## Color Scheme

```typescript
background: "#FFFFFF"      // White
secondary: "#F9FAFB"       // Light gray
accent: "#8B5CF6"          // Purple
foreground: "#111827"      // Dark gray/black text
muted: "#6B7280"          // Muted gray text
```

## Customization

### Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  background: { DEFAULT: "#0A0A0A", ... },
  accent: { DEFAULT: "#8B5CF6", ... },
}
```

### Content

- **Services**: Edit `app/services/page.tsx`
- **Industries**: Edit `app/industries/page.tsx`
- **About**: Edit `app/about/page.tsx`
- **Contact Info**: Edit `app/contact/page.tsx`

### Logo

Replace `public/logo.png` with your logo (recommended: 80x80px+)

## Build for Production

```bash
npm run build
npm start
```

## Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `.next`

## Key Differences from Previous Version

This enterprise version features:
- Clean white theme with purple accents
- Minimal, professional design
- Executive-friendly language
- Focus on risk reduction and trust
- Removed blog/insights section
- 5 core services (no grant services)
- Emphasis on 20+ years of experience
- Clean, restrained animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private - All rights reserved

## Support

For questions or issues, contact the development team.
