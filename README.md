# Elite Agent Hub

A production-ready SaaS website for Elite Agent Hub - Your 24/7 AI Receptionist that never misses a call.

## Features

- **Modern Tech Stack**: React + Vite + TypeScript + TailwindCSS
- **Fully Responsive**: Mobile-first design that works on all devices
- **Beautiful UI**: Neon blue glow effects, smooth animations, and professional design
- **Complete Pages**: Home, Hard Facts, How It Works, Pricing, FAQ, Book Demo, ROI Calculator, Legal
- **ROI Calculator**: Interactive calculator showing lost revenue from missed calls
- **Pricing Plans**: Four tier pricing with monthly/yearly toggle
- **Booking Integration**: Embedded booking widget for demo scheduling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd elite-agent-hub-claude
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## 🚀 Deploy & Preview the Website

Since local development servers may not be accessible in all environments, here are the easiest ways to preview and deploy your website:

### Option 1: Deploy to Vercel (Recommended - Fastest)

1. **Push your code to GitHub** (if not already done)
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the Vite settings
6. Click "Deploy"
7. **Your site will be live in ~1 minute!**

**Or use Vercel CLI:**
```bash
npm install -g vercel
vercel login
vercel
```

### Option 2: Deploy to Netlify

1. **Push your code to GitHub** (if not already done)
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"
7. **Your site will be live in ~2 minutes!**

**Or drag & drop the `dist` folder:**
1. Build your site: `npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder onto the page
4. **Instant preview!**

### Option 3: GitHub Pages

1. Install the `gh-pages` package:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts:
```json
"deploy": "vite build && gh-pages -d dist"
```

3. Update `vite.config.ts` with your repo name:
```typescript
export default defineConfig({
  base: '/elite-agent-hub-claude/',
  // ... rest of config
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in your repo settings (Settings → Pages → Source: gh-pages branch)

### Option 4: Local Build Preview

If you just want to see the built files locally:

```bash
npm run build
npm run preview
```

Then try accessing: `http://localhost:4173`

### Quick Preview (No Setup Required)

The easiest way to preview **right now**:

1. **Use Netlify Drop** (no account needed):
   - Run: `npm run build`
   - Visit: [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag the `dist` folder
   - Get an instant preview link!

2. **Use Vercel CLI** (fastest):
   ```bash
   npx vercel --prod
   ```
   Follow the prompts and get a live URL in seconds!

## Project Structure

```
elite-agent-hub-claude/
├── public/
│   └── images/
│       └── logo.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   ├── PricingCard.tsx
│   │   ├── StatCard.tsx
│   │   ├── CtaBand.tsx
│   │   └── FaqAccordion.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── HardFactsPage.tsx
│   │   ├── HowItWorksPage.tsx
│   │   ├── PricingPage.tsx
│   │   ├── FAQPage.tsx
│   │   ├── BookDemoPage.tsx
│   │   ├── RoiCalculatorPage.tsx
│   │   └── LegalPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Design System

### Colors
- Primary Navy: `#001F3F`
- Primary Blue: `#2563eb`
- Neon Blue: `rgba(0, 204, 255, 1)`
- Background Slate: `#f8fafc`
- CTA Gold: `#facc15`

### Typography
- Main Font: Inter
- Decorative Font: Playfair Display

### Effects
- Glow Effect: `shadow-glow` (light cyan)
- Strong Glow: `shadow-glow-strong` (neon blue on hover)
- Hover Scale: `hover:scale-110`

## License

Proprietary - Elite Agent Hub

## Support

For questions or support, please visit our website or book a demo.
