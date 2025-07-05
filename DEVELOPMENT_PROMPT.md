# 🕷️ Oraxia.online - Warframe Spider Queen Hub Development Prompt

## Project Overview
You are tasked with developing a comprehensive, SEO-optimized website for **Oraxia.online** - a Warframe-focused resource hub dedicated to the spider queen character Oraxia. This site will serve as the definitive English-language resource for Oraxia builds, guides, and community content.

## 🎯 Technical Stack & Architecture

### Core Technology Stack
- **HTML5**: Semantic markup with latest web standards
- **CSS3**: Modern CSS with Grid, Flexbox, and CSS Custom Properties
- **Vanilla JavaScript (ES2023)**: Modern JavaScript features, modules, and Web APIs
- **Progressive Web App (PWA)**: Service Worker, Web App Manifest
- **Build Tools**: Vite.js for development and bundling
- **CSS Framework**: Tailwind CSS for utility-first styling
- **Icons**: Lucide Icons for consistent iconography

### Architecture Principles
- **Mobile-First Responsive Design**
- **Progressive Enhancement**
- **Performance-First Approach** (Core Web Vitals optimization)
- **Accessibility-First** (WCAG 2.1 AA compliance)
- **SEO-Optimized** (Schema.org structured data)

## 📁 Project Structure

```
oraxia.online/
├── public/
│   ├── images/
│   │   ├── oraxia/
│   │   ├── abilities/
│   │   ├── builds/
│   │   └── ui/
│   ├── videos/
│   ├── favicon.ico
│   ├── manifest.json
│   ├── robots.txt
│   ├── sitemap.xml
│   └── ads.txt
├── src/
│   ├── assets/
│   │   ├── styles/
│   │   │   ├── base/
│   │   │   ├── components/
│   │   │   ├── layouts/
│   │   │   └── utilities/
│   │   ├── scripts/
│   │   │   ├── components/
│   │   │   ├── modules/
│   │   │   ├── utils/
│   │   │   └── data/
│   │   └── fonts/
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── content/
│   │   ├── interactive/
│   │   └── seo/
│   ├── pages/
│   │   ├── home/
│   │   ├── abilities/
│   │   ├── builds/
│   │   ├── unlock-guide/
│   │   ├── showcase/
│   │   ├── community/
│   │   └── blog/
│   ├── data/
│   │   ├── oraxia-abilities.json
│   │   ├── builds-data.json
│   │   ├── community-content.json
│   │   └── seo-metadata.json
│   └── templates/
├── dist/ (build output)
├── tests/
├── docs/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🔧 Feature Modules & Components

### 1. Core Layout Components
- **Header Navigation**: Responsive navigation with mobile menu
- **Hero Section**: Dynamic hero with Oraxia showcase
- **Footer**: Links, social media, legal information
- **Breadcrumbs**: SEO-friendly navigation trails

### 2. Content Display Components
- **Ability Cards**: Interactive ability showcase with animations
- **Build Calculator**: Interactive mod selection tool
- **Video Gallery**: YouTube embed with lazy loading
- **Image Gallery**: Optimized image carousel with WebP support
- **Community Feed**: Reddit/Discord content aggregation

### 3. Interactive Features
- **Build Simulator**: Drag-and-drop mod configuration
- **Damage Calculator**: Real-time damage calculations
- **Search Functionality**: Full-text search across all content
- **Filtering System**: Advanced content filtering
- **Bookmark System**: Save favorite builds and guides

### 4. SEO & Performance Components
- **Meta Tag Manager**: Dynamic meta tag generation
- **Schema Markup**: Structured data for rich snippets
- **Lazy Loading**: Progressive image and content loading
- **Service Worker**: Offline functionality and caching
- **Analytics Integration**: Privacy-focused analytics

### 5. Data Management
- **Content Management**: JSON-based content system
- **State Management**: Vanilla JavaScript state management
- **Local Storage**: User preferences and bookmarks
- **API Integration**: External data fetching utilities

## 🎨 Design System & UI Guidelines

### Color Palette
```css
:root {
  /* Primary Colors - Spider Queen Theme */
  --primary-dark: #1a0d1a;
  --primary-purple: #4a1a4a;
  --primary-violet: #6b2c6b;
  --accent-green: #00ff88;
  --accent-toxic: #88ff00;
  
  /* Neutral Colors */
  --gray-900: #0f0f0f;
  --gray-800: #1a1a1a;
  --gray-700: #2a2a2a;
  --gray-600: #3a3a3a;
  --gray-500: #5a5a5a;
  --gray-400: #7a7a7a;
  --gray-300: #9a9a9a;
  --gray-200: #bababa;
  --gray-100: #dadada;
  --gray-50: #fafafa;
  
  /* Status Colors */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;
}
```

### Typography
```css
/* Font Stack */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-heading: 'Orbitron', 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;

/* Font Scales */
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
--text-3xl: 1.875rem;
--text-4xl: 2.25rem;
--text-5xl: 3rem;
```

## 📄 Page-Specific Requirements

### 1. Homepage (`/`)
- **Hero Section**: Oraxia showcase with ability preview
- **Quick Navigation**: Direct links to major sections
- **Featured Builds**: Top 3 community builds
- **Latest Updates**: Recent content and news
- **Video Spotlight**: Featured community content

### 2. Abilities Page (`/abilities`)
- **Interactive Ability Cards**: Hover effects and animations
- **Detailed Mechanics**: In-depth ability explanations
- **Synergy Guide**: Ability combinations and strategies
- **Video Demonstrations**: Embedded gameplay footage
- **Mod Recommendations**: Suggested mods for each ability

### 3. Builds Page (`/builds`)
- **Build Categories**: Summoner, DPS, Tank builds
- **Interactive Builder**: Drag-and-drop mod interface
- **Damage Calculator**: Real-time damage calculations
- **Community Builds**: User-submitted configurations
- **Export/Import**: Build sharing functionality

### 4. Unlock Guide (`/unlock-guide`)
- **Step-by-Step Guide**: Detailed unlock process
- **Interactive Checklist**: Progress tracking
- **Video Walkthrough**: Embedded tutorial videos
- **Alternative Methods**: Multiple unlock paths
- **Troubleshooting**: Common issues and solutions

### 5. Showcase Page (`/showcase`)
- **Video Gallery**: Community gameplay videos
- **Screenshot Gallery**: High-quality game screenshots
- **Build Demonstrations**: Live build testing
- **Community Highlights**: Featured player content
- **Submit Content**: User submission form

### 6. Community Page (`/community`)
- **Reddit Integration**: Latest discussions and posts
- **Discord Highlights**: Community conversations
- **Player Spotlights**: Featured community members
- **Build Sharing**: Community build database
- **Discussion Forums**: Integrated comment system

## 🔍 SEO Implementation Strategy

### Technical SEO
```html
<!-- Essential Meta Tags -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Complete Oraxia guide for Warframe - abilities, builds, unlock methods, and community content for the Spider Queen">
<meta name="keywords" content="oraxia, warframe, spider queen, builds, abilities, guide, unlock, mods">
<meta name="author" content="Oraxia.online">
<link rel="canonical" href="https://oraxia.online/">

<!-- Open Graph Tags -->
<meta property="og:title" content="Oraxia - Warframe Spider Queen Hub">
<meta property="og:description" content="Your ultimate resource for Oraxia builds, abilities, and guides">
<meta property="og:image" content="https://oraxia.online/images/oraxia-og.jpg">
<meta property="og:url" content="https://oraxia.online/">
<meta property="og:type" content="website">

<!-- Twitter Card Tags -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Oraxia - Warframe Spider Queen Hub">
<meta name="twitter:description" content="Your ultimate resource for Oraxia builds, abilities, and guides">
<meta name="twitter:image" content="https://oraxia.online/images/oraxia-twitter.jpg">
```

### Schema.org Structured Data
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Oraxia - Warframe Spider Queen Hub",
  "url": "https://oraxia.online",
  "description": "Complete guide and resource hub for Oraxia in Warframe",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://oraxia.online/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### Target Keywords
- **Primary**: oraxia, oraxia warframe, warframe spider queen
- **Secondary**: oraxia build, oraxia abilities, oraxia guide
- **Long-tail**: how to unlock oraxia warframe, best oraxia mods, oraxia build guide 2024

## ⚡ Performance Optimization

### Core Web Vitals Targets
- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1

### Implementation Strategies
```javascript
// Lazy Loading Implementation
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      observer.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));
```

### Resource Optimization
- **Image Formats**: WebP with JPEG fallback
- **Font Loading**: `font-display: swap`
- **CSS**: Critical CSS inlining
- **JavaScript**: Code splitting and tree shaking
- **Service Worker**: Aggressive caching strategy

## 🧪 Testing Strategy

### Unit Tests
```javascript
// Example test structure
describe('Build Calculator', () => {
  test('calculates damage correctly', () => {
    const build = new OraxiaBuild();
    build.addMod('Serration', 10);
    expect(build.calculateDamage()).toBe(expectedValue);
  });
});
```

### Integration Tests
- **Page Load Tests**: Performance and functionality
- **API Integration**: External data fetching
- **User Interaction**: Form submissions and navigation
- **Cross-browser**: Chrome, Firefox, Safari, Edge

### Accessibility Tests
- **Screen Reader**: NVDA, JAWS compatibility
- **Keyboard Navigation**: Tab order and focus management
- **Color Contrast**: WCAG AA compliance
- **Semantic HTML**: Proper heading hierarchy

## 🚀 Development Workflow

### Phase 1: Foundation (Week 1-2)
1. **Project Setup**: Initialize Vite project with Tailwind CSS
2. **Base Architecture**: Create component structure and utilities
3. **Design System**: Implement color palette and typography
4. **Core Layout**: Header, footer, and navigation components

### Phase 2: Content Pages (Week 3-4)
1. **Homepage**: Hero section and featured content
2. **Abilities Page**: Interactive ability showcase
3. **Data Integration**: JSON-based content management
4. **Responsive Design**: Mobile-first implementation

### Phase 3: Interactive Features (Week 5-6)
1. **Build Calculator**: Drag-and-drop interface
2. **Search Functionality**: Full-text search implementation
3. **User Preferences**: Local storage integration
4. **Performance Optimization**: Lazy loading and caching

### Phase 4: Content & SEO (Week 7-8)
1. **Content Population**: All pages with complete content
2. **SEO Implementation**: Meta tags and structured data
3. **Analytics Integration**: Privacy-focused tracking
4. **Testing & Optimization**: Performance and accessibility

## 📋 Implementation Checklist

### Technical Requirements
- [ ] HTML5 semantic markup
- [ ] CSS Grid and Flexbox layouts
- [ ] ES2023 JavaScript features
- [ ] Progressive Web App functionality
- [ ] Service Worker implementation
- [ ] Responsive design (mobile-first)
- [ ] Cross-browser compatibility
- [ ] Performance optimization
- [ ] Accessibility compliance
- [ ] SEO optimization

### Content Requirements
- [ ] Oraxia abilities detailed guide
- [ ] Build calculator with mod database
- [ ] Unlock guide with step-by-step instructions
- [ ] Video showcase with YouTube integration
- [ ] Community content aggregation
- [ ] Blog section for SEO content
- [ ] Search functionality
- [ ] User bookmark system

### Quality Assurance
- [ ] Unit test coverage > 80%
- [ ] Integration test suite
- [ ] Performance benchmarks met
- [ ] Accessibility audit passed
- [ ] SEO audit completed
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] Load testing completed

## 🎯 Success Metrics

### Technical Metrics
- **Page Load Speed**: < 3 seconds on 3G
- **Lighthouse Score**: > 90 across all categories
- **Bundle Size**: < 500KB gzipped
- **Test Coverage**: > 80%

### Business Metrics
- **Organic Traffic**: Target 10K monthly visitors
- **Engagement**: > 3 minutes average session
- **Conversion**: > 5% to community platforms
- **User Retention**: > 30% returning visitors

## 🔐 Security & Privacy

### Security Measures
- **Content Security Policy**: Strict CSP headers
- **HTTPS Only**: Force secure connections
- **Input Validation**: Sanitize all user inputs
- **XSS Prevention**: Proper data escaping

### Privacy Compliance
- **Cookie Policy**: Clear cookie usage disclosure
- **Data Minimization**: Collect only necessary data
- **User Consent**: Explicit consent for tracking
- **Data Retention**: Clear retention policies

---

## 🚀 Getting Started

1. **Clone Repository**: `git clone https://github.com/username/oraxia.online.git`
2. **Install Dependencies**: `npm install`
3. **Start Development**: `npm run dev`
4. **Build for Production**: `npm run build`
5. **Deploy**: `npm run deploy`

Remember to follow the SOLID principles, DRY principle, KISS principle, and YAGNI principle throughout development. Keep components under 500 lines and maintain clean, readable code architecture.

Good luck building the ultimate Oraxia resource hub! 🕷️ 