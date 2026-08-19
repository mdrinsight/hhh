import { PortfolioItem, Founder, PricingPlan, ChatScenario, ReferenceSite, HtmlAuditPoint } from '../types';

export const MARZOFT_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'wedding',
    title: 'Marzoft Royal Wedding Suite',
    category: 'Luxury Micro-Experience',
    tag: 'SPATIAL INVITATION',
    badge: 'LUXURY TIER',
    description: 'High-ticket interactive digital wedding portal featuring gold accents, fluid countdown timers, digital guest RSVP, and WhatsApp greeting dispatch.',
    demoUrl: 'https://mdrinsight.github.io/Wedding-Invitation-Demo/',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
    themeColor: '#D4AF37',
    features: ['Live Dynamic Countdown Engine', 'Automated WhatsApp RSVP Routing', 'Gold Particle Ambient Shimmer', 'Interactive Photo Gallery & Schedule']
  },
  {
    id: 'birthday',
    title: 'Marzoft Celestial Birthday',
    category: 'Celebration Micro-Experience',
    tag: 'SPATIAL REGISTRY',
    badge: 'INTERACTIVE',
    description: 'Cosmic-themed celebration portal with high-frequency particle elements, custom neon motion, wishing wall, and virtual gift registry.',
    demoUrl: 'https://mdrinsight.github.io/Birthday-Wishes-Demo/',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop',
    themeColor: '#00F0FF',
    features: ['Neon Conic Gradient Dynamics', 'Interactive Wish Submission Matrix', 'Floating Bokeh Particle Physics', 'Live Music & Celebration Stream']
  },
  {
    id: 'health',
    title: 'Marzoft Health & Wellness',
    category: 'Clinical & Wellness Platform',
    tag: 'ECOSYSTEM CORE',
    badge: 'HIGH CONVERSION',
    description: 'Modern patient onboarding portal, doctor schedule explorer, direct WhatsApp prescription desk, and appointment checkout.',
    demoUrl: 'https://mdrinsight.github.io/Marzoft-Health-Wellness-Demo/',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop',
    themeColor: '#10B981',
    features: ['1-Click Slot Booking to WhatsApp', 'Interactive Service Price Matrix', 'Trust Badges & Patient Testimonials', 'Sub-second Edge Speed Loading']
  },
  {
    id: 'event',
    title: 'Marzoft Event Planner',
    category: 'Curation & Production Suite',
    tag: 'ENTERPRISE DECK',
    badge: 'PORTAL',
    description: 'Bespoke event planning showroom with 3D package customizers, budget estimators, and client consultation booking handshakes.',
    demoUrl: 'https://mdrinsight.github.io/Marzoft-Event-Planners-Demo/',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
    themeColor: '#8B5CF6',
    features: ['Interactive Stage & Theme Curation', 'Custom Quote Generator', 'Live WhatsApp Event Consultation', 'Multi-tier Package Comparison']
  },
  {
    id: 'realestate',
    title: 'Marzoft Real Estate Showroom',
    category: 'High-Ticket Property Showcase',
    tag: 'LUXURY SHOWROOM',
    badge: '3D SHOWCASE',
    description: 'Ultra-luxurious property listing platform with virtual walkthrough triggers, interactive floor plan breakdowns, and VIP private tour bookings.',
    demoUrl: 'https://mdrinsight.github.io/Marzoft-Real-Estate-Demo/',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    themeColor: '#3B82F6',
    features: ['High-Res Property Gallery & Badges', 'Mortgage & EMI Estimator', 'Direct VIP Broker WhatsApp Handshake', 'Neighborhood Map & Highlights']
  },
  {
    id: 'salon',
    title: 'Marzoft Salon & Bridal Spa',
    category: 'Lifestyle & Spa Scheduler',
    tag: 'LUXURY BOOKING',
    badge: 'CLIENT MAGNET',
    description: 'Aesthetic bridal makeup and premium salon booking ecosystem with stylist availability selectors, visual menu, and instant confirmation.',
    demoUrl: 'https://mdrinsight.github.io/Marzoft-Salon-Demo/',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop',
    themeColor: '#E63946',
    features: ['Stylist & Service Combination Picker', 'Bridal Package Customizer', 'WhatsApp Direct Confirmation Slip', 'Visual Before & After Showcase']
  }
];

export const MARZOFT_FOUNDERS: Founder[] = [
  {
    id: 'rasool',
    name: 'Mohammed Rasool R',
    role: 'Chief Technology Officer // Co-Founder',
    title: 'AI-Augmented Lead Architect & Full-Stack Engineer',
    tagline: 'Engineering high-velocity web frameworks that transform casual visitors into paying clients.',
    phone: '+91 74188 73664',
    whatsappUrl: 'https://wa.me/917418873664?text=Hi%20Rasool,%20I%20visited%20Marzoft%20Technologies%20and%20want%20to%20discuss%20building%20our%20website!',
    college: 'Thiagarajar Polytechnic College',
    academicTrack: 'Computer Science & Information Technology (2025-2028)',
    school: 'John Britto Matriculation Hr. Sec. School, Kamalapuram',
    languages: ['Tamil (Native)', 'English (Professional)', 'Urdu (Fluent)'],
    bio: 'Highly proactive Computer Science architect and co-founder of Marzoft Technologies. Specializes in combining modern frontend engineering, lightning-fast edge deployment, and generative AI prompt workflows to produce production-grade web systems at 10x traditional speed.',
    skills: [
      'Semantic Modern Architecture (React / TypeScript / Vite)',
      'High-Converting Funnel & UI Psychology',
      'Prompt Architecture & Google AI Studio Workflows',
      'Edge CDN Deployment & GitHub Actions Workflows',
      'DNS Infrastructure (Hostinger, Cloudflare, GoDaddy, Namecheap)',
      'WhatsApp Business API Handshake Integration',
      'Sub-second Performance & Core Web Vitals Optimization'
    ],
    experience: [
      {
        title: 'Co-Founder & Chief Technology Officer',
        company: 'Marzoft Technologies',
        period: 'January 2026 — Present',
        description: 'Architecting ultra-responsive business web platforms, custom micro-experience suites, and direct client intake engines. Serving businesses across Salem, Tamil Nadu, and global clients.'
      }
    ],
    avatarSkin: '#ffd1dc',
    avatarHair: '#091e3a',
    hasGlasses: false
  },
  {
    id: 'chakravarthi',
    name: 'Chakravarthi N (CK)',
    role: 'Director of UX Engineering // Co-Founder',
    title: 'Full-Stack Developer & Motion UI Specialist',
    tagline: 'Crafting fluid motion coordinates and tactile visual layouts that make brands unforgettable.',
    phone: '+91 78457 99263',
    whatsappUrl: 'https://wa.me/917845799263?text=Hi%20CK,%20I%20checked%20out%20Marzoft%20Technologies%20and%20want%20to%20craft%20a%20modern%20website%20with%20you!',
    college: 'Thiagarajar Polytechnic College',
    academicTrack: 'Computer Science Engineering (2025-2028)',
    school: 'Narayana CBSE School, OMR, Chennai',
    languages: ['Tamil (Native)', 'English (Fluent)'],
    bio: 'Detail-oriented Computer Science engineer and co-founder of Marzoft Technologies. Dedicated to building smooth interactive animations, touch-responsive fluid layouts, and ergonomic interfaces that look like they were built in 2030.',
    skills: [
      'Motion Dynamics & GSAP Spatial Physics',
      'Modern Tailwind & Glassmorphism Shader UI',
      'Fluid Mobile Touch Scaling & Viewport Optimization',
      'Cross-Browser Rendering & Zero-Lag Responsive Systems',
      'Micro-Interactions & Interactive Web Ergonomics',
      'Git / GitHub Branch Release & Continuous Integration',
      'Conversion Architecture & UX Usability Optimization'
    ],
    experience: [
      {
        title: 'Co-Founder & Director of UX Engineering',
        company: 'Marzoft Technologies',
        period: 'January 2026 — Present',
        description: 'Engineering the design system, fluid animation physics, responsive touch interfaces, and interactive client prototypes for Marzoft client roster.'
      }
    ],
    avatarSkin: '#ffdfba',
    avatarHair: '#091e3a',
    hasGlasses: true
  }
];

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'insta-trap',
    title: 'The "Instagram Is Enough" Myth',
    subtitle: 'When a business owner relies 100% on Instagram DMs',
    category: 'Credibility & Control',
    clientAvatar: '🛍️',
    clientName: 'Suresh (Boutique Owner)',
    messages: [
      { sender: 'client', text: 'Bro why do I need a website? I already have 2,000 followers on Instagram and post reels daily! 😎', time: '10:14 AM' },
      { sender: 'marzoft', text: 'Nice! Question: What happens when Instagram algorithm updates and your reach drops by 80% tomorrow? Or when a customer asks "Where is your full catalog and size chart?"', time: '10:15 AM' },
      { sender: 'client', text: 'I tell them to DM me for price, then I copy paste 40 images manually in chat 😅', time: '10:16 AM' },
      { sender: 'marzoft', text: '💀 Exactly. 73% of customers leave when they see "DM for price". With a Marzoft website, they browse in 5 seconds, pick their size, and hit 1-click WhatsApp order. Zero manual typing for you.', time: '10:17 AM', isPunchline: true },
      { sender: 'client', text: 'Wait... so I don\'t have to stay awake until 1 AM answering "PP please"? Build me one now! 🚀', time: '10:18 AM' }
    ],
    takeaway: 'Relying solely on social media is renting your business on someone else\'s land. A website is your own digital real estate that closes sales 24/7.'
  },
  {
    id: 'pdf-nightmare',
    title: 'The "45MB WhatsApp PDF Menu" Disaster',
    subtitle: 'How restaurants and clinics lose 50% of orders before they even start',
    category: 'Friction Killer',
    clientAvatar: '🍽️',
    clientName: 'Ramesh (Cafe & Resto Owner)',
    messages: [
      { sender: 'client', text: 'We send our 35-page PDF menu to everyone who messages us on WhatsApp. Works fine right?', time: '02:30 PM' },
      { sender: 'marzoft', text: 'Have you tried downloading a 35MB PDF on 4G while standing hungry on the street? Nobody opens it bro! 😭', time: '02:31 PM' },
      { sender: 'client', text: 'Haha true, half the customers say "Can you just tell me what soup you have today?" 😂', time: '02:32 PM' },
      { sender: 'marzoft', text: 'With our dynamic web menu, they tap a link, see today\'s specials with appetizing photos, click "Order on WhatsApp", and your kitchen receives a clean formatted receipt in 3 seconds.', time: '02:33 PM', isPunchline: true },
      { sender: 'client', text: 'Bro that is 100x cleaner. Let\'s set up our Marzoft food portal this week.', time: '02:34 PM' }
    ],
    takeaway: 'Friction kills conversions. A fast, interactive mobile website turns curiosity into instant orders.'
  },
  {
    id: 'nephew-trap',
    title: 'The "My College Nephew Will Do It For ₹500" Tale',
    subtitle: 'The true cost of a cheap, broken website',
    category: 'Professional Authority',
    clientAvatar: '🏢',
    clientName: 'Vikram (Real Estate Developer)',
    messages: [
      { sender: 'client', text: 'My cousin\'s son said he can make a site in WordPress for ₹1,000 using a cracked template.', time: '05:00 PM' },
      { sender: 'marzoft', text: 'Awesome! Did he configure SSL certificates, sub-second CDN caching, mobile touch lock, WhatsApp automated handshakes, and SEO indexing for Salem real estate keywords?', time: '05:01 PM' },
      { sender: 'client', text: 'He sent me a site with placeholder Latin text ("Lorem Ipsum") and the contact button goes to a 404 error page 😭', time: '05:03 PM' },
      { sender: 'marzoft', text: 'A broken website makes a ₹50 Lakh property look like a scam. A Marzoft luxury showroom makes clients say "These guys are legit, book a site visit right now."', time: '05:04 PM', isPunchline: true },
      { sender: 'client', text: 'Take my brief. I cannot afford to lose high-ticket clients over a broken site.', time: '05:05 PM' }
    ],
    takeaway: 'Your website is the face of your business. Cheap design costs you thousands in lost client trust.'
  },
  {
    id: 'google-ghost',
    title: 'The "We Are Famous In Our Area" Illusion',
    subtitle: 'What happens when new customers search for your category on Google',
    category: 'Search & Visibility',
    clientAvatar: '🩺',
    clientName: 'Dr. Anand (Dental Clinic)',
    messages: [
      { sender: 'client', text: 'Everyone in our neighborhood knows our clinic. Do doctors really need a website?', time: '08:20 PM' },
      { sender: 'marzoft', text: 'Doctor, when a family moves into Salem or searches "Best cosmetic dentist near me" on Google at 11 PM, who do they find? Your clinic or your competitor with a verified website?', time: '08:22 PM' },
      { sender: 'client', text: 'Hmm... they probably find the clinic with the online booking page and reviews.', time: '08:23 PM' },
      { sender: 'marzoft', text: 'Exactly. Without a website, you are literally giving 40-50 high-value dental appointments every month to competitors for free.', time: '08:24 PM', isPunchline: true },
      { sender: 'client', text: 'That hurts to hear, but you\'re 100% right. Let\'s launch our clinic portal.', time: '08:25 PM' }
    ],
    takeaway: 'People search before they buy. If you don\'t exist on Google with a verified web presence, you don\'t exist to modern buyers.'
  }
];

export const REFERENCE_SITES: ReferenceSite[] = [
  {
    name: '1. Refokus (refokus.com)',
    url: 'https://www.refokus.com',
    whyItWorks: 'Elite Webflow agency known for immersive micro-interactions, marquee motion, and proof-driven storytelling.',
    keyFeatures: ['Interactive project preview cursors', 'Proof metrics in bold display typography', 'Subtle dark aesthetics with neon accents', 'Seamless transition from case study to contact form'],
    psychologicalHook: 'Shows extreme craftsmanship in the first 3 seconds so the client never questions their pricing.',
    marzoftTakeaway: 'We integrated Refokus-style live preview sandboxes so clients can test-drive working websites on the spot.'
  },
  {
    name: '2. Cuberto (cuberto.com) & Active Theory',
    url: 'https://cuberto.com',
    whyItWorks: 'World-famous digital studio using magnetic buttons, playful physics, and frictionless UI ergonomics.',
    keyFeatures: ['Cursor-following avatar interactions', 'Tactile cards with 3D tilt effects', 'Whimsical yet high-converting booking funnels', 'Zero-jargon, value-first messaging'],
    psychologicalHook: 'Makes web browsing feel like playing an expensive videogame — users stay 3x longer.',
    marzoftTakeaway: 'We implemented interactive founder avatars that look at your cursor and playful interactive configurators.'
  },
  {
    name: '3. Metalab (metalab.com)',
    url: 'https://www.metalab.com',
    whyItWorks: 'The agency that built Slack, Uber, and Headspace. Masters of clear client problem vs. solution breakdown.',
    keyFeatures: ['Direct value propositions ("We turn ideas into products")', 'Transparent workflow timelines', 'Clear categorization of services', 'Strong founder conviction and direct contact'],
    psychologicalHook: 'Speaks directly to the business owner\'s wallet, not developer jargon.',
    marzoftTakeaway: 'We simplified our service tiers so clients understand the exact return on investment in plain English.'
  },
  {
    name: '4. Locomotive Agency (locomotive.ca)',
    url: 'https://locomotive.ca',
    whyItWorks: 'Award-winning Montreal agency renowned for smooth scroll engines, editorial typography, and spatial showcase decks.',
    keyFeatures: ['Smooth inertia scroll experience', 'High-contrast typography pairing', 'Bespoke micro-experiences and digital invitations', 'Dynamic filtering of projects'],
    psychologicalHook: 'Makes every small business feel like a global luxury brand.',
    marzoftTakeaway: 'We designed the specialized Celebration Micro-Suites (Royal Wedding & Celestial Birthday) with luxury editorial polish.'
  },
  {
    name: '5. Bruno Simon (bruno-simon.com) & Paco Coursey',
    url: 'https://bruno-simon.com',
    whyItWorks: 'Legendary developer portfolio that went viral by making the portfolio an interactive playable game and tool.',
    keyFeatures: ['Interactive controls and sound feedback', 'Witty personality throughout the copy', 'Memorable easter eggs that clients remember forever', 'Live preview sandboxes'],
    psychologicalHook: 'Memorable personality beats boring generic corporate websites 100 out of 100 times.',
    marzoftTakeaway: 'We added the funny client chat simulator, interactive loss calculator, and instant WhatsApp scope dispatcher.'
  }
];

export const HTML_AUDIT_POINTS: HtmlAuditPoint[] = [
  {
    category: 'Critical Issue',
    originalState: 'Monolithic 1,200-line HTML with external script dependencies (GSAP CDN, Tailwind CDN) causing flash of unstyled content and mobile lag.',
    improvedState: 'Modular, blazing-fast React 19 + Vite + Tailwind CSS v4 architecture with zero CDN blocking and sub-50ms render speed.',
    whyItMatters: 'If your web development agency site takes 4 seconds to load on 4G, clients will doubt your ability to build fast websites for them.'
  },
  {
    category: 'Conversion Improvement',
    originalState: 'No psychological value justification. Jumped straight into "Engineering Digital Luxury" with technical buzzwords ("Geom: Helix", "Vector Targets").',
    improvedState: 'Added the "Why Your Business Needs A Website" brainwash module, interactive revenue loss calculator, and funny relatable client chats.',
    whyItMatters: 'Clients don\'t buy "Geom Helix" — they buy more inquiries, fewer repetitive WhatsApp calls, and higher prestige in their city.'
  },
  {
    category: 'UX & Mobile Polish',
    originalState: 'Complex 3D CSS deck was overflowing and clunky on Android/iOS screens with hard-to-click small buttons.',
    improvedState: 'Fluid mobile-first responsive deck with dedicated sandbox modals, touch-safe cards, and instant fullscreen preview portals.',
    whyItMatters: 'Over 82% of Indian clients and business owners browse websites on their smartphones via WhatsApp links.'
  },
  {
    category: 'Architectural Shift',
    originalState: 'Form had stepped inputs without instant preset packages or live price transparency, resulting in form abandonment.',
    improvedState: 'Interactive 4-Step Scope & WhatsApp Dispatch Configurator with live preview, preset business types, and automated message generator.',
    whyItMatters: 'Reduces intake friction from 5 minutes to 30 seconds, feeding warm leads directly into Rasool & CK\'s WhatsApp with full project requirements.'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'start',
    name: 'MARZOFT START',
    category: 'Single-Page High Velocity',
    level: 'ESSENTIAL',
    turnaround: '3 – 5 Business Days',
    description: 'Perfect for local businesses, clinics, creators, and consultants wanting instant online credibility and automated WhatsApp inquiries.',
    accentColor: '#3B82F6',
    recommendedFor: 'Clinics, Local Cafes, Freelancers, Consultants',
    features: [
      'Single-Page High-Converting Architecture',
      'Direct WhatsApp Inquiry & Order Handshake',
      'Mobile-First Touch & Performance Engine',
      'Google Maps & Location Verification Integration',
      'Free Custom Domain Setup Support (1 Year)',
      'High-Speed Edge Global CDN Hosting',
      '30 Days Post-Launch Maintenance Included'
    ]
  },
  {
    id: 'pro',
    name: 'MARZOFT PRO',
    category: 'Multi-Page / Interactive Showcase',
    level: 'MOST POPULAR',
    badge: 'POPULAR CHOICE',
    turnaround: '7 – 10 Business Days',
    description: 'Our signature package for ambitious brands, restaurants, real estate firms, and event planners demanding elite visuals and rich interactive tools.',
    accentColor: '#CCFF00',
    recommendedFor: 'Growing Brands, Real Estate, Event Firms, Salons',
    features: [
      'Multi-Page Dynamic Spatial Web Architecture',
      'Fluid Motion Dynamics & Micro-Interactions',
      'Interactive Product Catalog / Menu / Service Matrix',
      'Automated WhatsApp Booking Slip Formatter',
      'SEO Keyword Optimization for Regional Google Search',
      'Free Custom .com / .in Domain Setup Support',
      'Custom Brand Typography & Luxury Dark/Light Theming',
      '60 Days Dedicated Direct Founder Support'
    ]
  },
  {
    id: 'elite',
    name: 'MARZOFT ELITE',
    category: 'Bespoke Custom Web Experience',
    level: 'ENTERPRISE',
    turnaround: 'Custom Scoped Timeline',
    description: 'Full custom-engineered 3D web applications, client portals, custom booking engines, and bespoke startup digital transformations.',
    accentColor: '#D4AF37',
    recommendedFor: 'Enterprises, High-Ticket Luxury Brands, Startups',
    features: [
      'Custom Three.js / WebGL Spatial Experiences',
      'Full Dynamic Database & Client Portal Integration',
      'Custom Payment Gateway & Invoicing Handshake',
      'Multi-Language Localization Engine',
      'Advanced Lead Scoring & Analytics Pipeline',
      'White-Glove VIP Direct Line with CTO & Lead UX',
      'Lifetime Architecture Warranty & VIP SLA'
    ]
  }
];

export const FAQS = [
  {
    question: 'Why do I need a website if I already have an Instagram or Facebook page?',
    answer: 'Social media algorithms control who sees your posts — you are renting your audience. A website gives you 100% control, ranks on Google when local customers search for your service, provides 24/7 automated booking without manual DM replies, and establishes instant trust for high-ticket clients.'
  },
  {
    question: 'How does the WhatsApp booking integration work?',
    answer: 'When a customer selects a service, package, or menu item on your Marzoft website, our engine automatically formats a neat, error-free summary and opens WhatsApp with your number pre-filled. You receive clean, ready-to-close orders without back-and-forth messaging!'
  },
  {
    question: 'Do I need technical skills to run my website after launch?',
    answer: 'Not at all! We build our websites with clean structures and provide direct WhatsApp video walkthroughs. Plus, our Start, Pro, and Elite packages come with post-launch support where Rasool and CK handle updates for you.'
  },
  {
    question: 'How fast can Marzoft launch our website?',
    answer: 'Our Marzoft Start package delivers in just 3 to 5 business days. Our Marzoft Pro package delivers in 7 to 10 days. We use modern AI-accelerated frameworks to launch 3x faster than slow corporate agencies.'
  },
  {
    question: 'Can you include custom domains like mybusiness.com?',
    answer: 'Yes! We configure your custom domain (DNS records, SSL security lock, Cloudflare CDN) across Hostinger, GoDaddy, Namecheap, or any registrar of your choice.'
  }
];
