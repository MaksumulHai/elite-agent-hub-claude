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
