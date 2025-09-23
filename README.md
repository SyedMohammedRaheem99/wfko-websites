# WFKO - World Freestyle Kickboxing Organization

A production-quality, responsive website for the World Freestyle Kickboxing Organization (WFKO), built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0 or later
- npm, yarn, or pnpm

### Development Setup

1. **Clone and install dependencies:**
   ```bash
   cd wfko-website
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🏢 Project Structure

```
wfko-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── components/         # Reusable components
│   │   ├── about/              # About page
│   │   ├── disciplines/        # Disciplines pages
│   │   ├── leadership/         # Leadership page
│   │   ├── events/             # Events pages
│   │   ├── results/            # Rankings page
│   │   ├── media/              # Media center
│   │   ├── legal/              # Legal pages
│   │   └── contact/            # Contact page
│   └── globals.css             # Global styles
├── content/                    # JSON data files
│   ├── disciplines.json        # Discipline information
│   ├── leadership.json         # Leadership data
│   ├── events.json             # Events data
│   ├── rankings.json           # Athlete rankings
│   ├── news.json               # News articles
│   └── site-config.json        # Site configuration
├── public/                     # Static assets
│   ├── assets/                 # Images and media
│   ├── sitemap.xml             # SEO sitemap
│   └── robots.txt              # Search engine robots
└── README.md                   # This file
```

## 🎨 Design System

### Color Palette
- **Background:** `#0F1724` (Charcoal)
- **Primary:** `#C59B3B` (Gold)
- **Secondary:** `#D7263D` (Red)
- **Text:** `#FFFFFF` (White)

### Typography
- **Headings:** Poppins (Google Fonts)
- **Body:** Inter (Google Fonts)

## 📋 Content Management

All content is stored in JSON files in the `/content` directory:

### Disciplines (`content/disciplines.json`)
```json
{
  "disciplines": [
    {
      "slug": "full-contact",
      "title": "Freestyle Full Contact",
      "category": "ring",
      "excerpt": "...",
      "full_description": "...",
      "hero_image": "/assets/..."
    }
  ]
}
```

### Leadership (`content/leadership.json`)
```json
{
  "leadership": [
    {
      "name": "Brian W Beck",
      "title": "World President",
      "continent": "Europe",
      "country": "United Kingdom",
      "email": "bmaa_uk@yahoo.com",
      "phone": "+447341607795",
      "bio": "..."
    }
  ]
}
```

### Events (`content/events.json`)
```json
{
  "events": [
    {
      "id": "world-freestyle-cup-2025",
      "title": "World Freestyle Cup",
      "date": "2025-10-10",
      "location": "Bucharest, Romania",
      "venue": "National Arena Bucharest",
      "description": "...",
      "disciplines": [...],
      "featured": true
    }
  ]
}
```

## 🛠️ Backend Integration

The site is designed for easy backend integration:

### API Endpoints (Recommended)
```
GET /api/disciplines       # Get all disciplines
GET /api/leadership        # Get leadership data
GET /api/events           # Get events
GET /api/rankings         # Get athlete rankings
GET /api/news             # Get news articles
POST /api/contact         # Contact form submission
POST /api/newsletter      # Newsletter signup
```

### Form Handling
- Contact form in `/src/app/contact/page.tsx`
- Newsletter signup in footer component
- Currently mocked - replace with actual API calls

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub repository
2. Connect to Vercel
3. Deploy automatically

### Netlify
1. Build command: `npm run build`
2. Publish directory: `out` (if using static export)
3. Deploy

### Static Export
```bash
# Add to next.config.ts
const nextConfig = {
  output: 'export',
  distDir: 'out'
};

# Build static site
npm run build
```

## 🔍 SEO & Performance

### Features Implemented
- **Meta tags** for all pages
- **Open Graph** tags for social sharing
- **Structured data** for events and organization
- **Sitemap.xml** for search engines
- **Robots.txt** for crawler instructions
- **Image optimization** with Next.js Image component
- **Lazy loading** for better performance

### Performance Optimizations
- **Tailwind CSS** for minimal CSS bundle
- **Component code splitting**
- **Font optimization** with Google Fonts
- **Image optimization** and responsive images

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Content Updates

### Adding New Disciplines
1. Add discipline data to `content/disciplines.json`
2. Add corresponding images to `public/assets/`
3. The site will automatically generate pages

### Adding New Events
1. Update `content/events.json`
2. Events will appear in calendar and listings

### Updating Leadership
1. Modify `content/leadership.json`
2. Changes reflect immediately on leadership page

## 🔒 Security

### GDPR Compliance
- Cookie consent banner
- Privacy policy page
- Data protection information

### Content Security
- No sensitive data in frontend code
- Environment variables for API keys
- Input validation on forms

## 🌍 Internationalization

The site structure supports future i18n implementation:
- Separate content files per language
- URL structure: `/en/about`, `/es/about`
- Language switcher component ready

## 🐛 Known Issues & Limitations

1. **PDF Images:** Original PDF images not extracted - using placeholders
2. **SVG Logo:** Logo placeholder used - replace with actual WFKO logo
3. **Maps:** Google Maps integration placeholder
4. **Videos:** Video players use placeholders
5. **Form Submission:** Contact forms are mocked

## 🚀 Next Steps

### Phase 1: Content
1. Replace placeholder images with actual photos
2. Add real WFKO logo
3. Complete content review and copy editing

### Phase 2: Backend
1. Implement contact form handling
2. Add newsletter signup functionality
3. Create admin interface for content management

### Phase 3: Features
1. Add user authentication for athletes
2. Implement event registration
3. Add payment processing for memberships

### Phase 4: Enhancement
1. Multi-language support
2. Mobile app API endpoints
3. Real-time event updates

## 📞 Support

For technical support or questions about this implementation:
- **Email:** bmaa_uk@yahoo.com
- **Phone:** +447341607795

---

**Built with ❤️ by Mohammed Raheem**

*This is a demo implementation showcasing WFKO's digital presence. All content is structured for easy backend integration and content management.*
