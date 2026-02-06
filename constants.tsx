import { Service, CaseStudy, Testimonial, Tool, Experience } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Meta Ads Management',
    description: 'Scaling 50+ local and foreign brands across Facebook & Instagram with high-ROAS strategies.',
    icon: 'Facebook',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '2',
    title: 'Google Ads Growth',
    description: 'Dominating search intent for international clients in the US, UK, and India markets.',
    icon: 'MousePointer2',
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Lead Generation Systems',
    description: 'Custom funnels for local service businesses and global B2B SaaS firms.',
    icon: 'Target',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '4',
    title: 'Social Media Marketing',
    description: 'Organic and paid harmony for creators and brands globally to boost brand authority.',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '5',
    title: 'Conversion Optimization',
    description: 'Landing page audits for diverse niches, ensuring high conversion rates for every click.',
    icon: 'LayoutDashboard',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '6',
    title: 'Analytics & Reporting',
    description: 'Transparent data dashboards for local startups and international enterprises.',
    icon: 'PieChart',
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=800'
  }
];

export const TOOLS: Tool[] = [
  { 
    name: 'GTM', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Google_Tag_Manager_icon.svg/1024px-Google_Tag_Manager_icon.svg.png', 
    category: 'Tracking',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600'
  },
  { 
    name: 'Meta Ads Manager', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/1024px-Meta_Platforms_Inc._logo.svg.png', 
    category: 'Advertising',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600'
  },
  { 
    name: 'Google Ads', 
    logo: 'https://www.vectorlogo.zone/logos/google_ads/google_ads-icon.svg', 
    category: 'Advertising',
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=600'
  },
  { 
    name: 'GA4', 
    logo: 'https://www.vectorlogo.zone/logos/google_analytics/google_analytics-icon.svg', 
    category: 'Analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
  },
  { 
    name: 'Canva', 
    logo: 'https://www.vectorlogo.zone/logos/canva/canva-icon.svg', 
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=600'
  },
  { 
    name: 'HubSpot', 
    logo: 'https://www.vectorlogo.zone/logos/hubspot/hubspot-icon.svg', 
    category: 'CRM',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs1',
    title: 'E-commerce Scale-up',
    category: 'FB Ads / E-com',
    description: 'Scaled a boutique fashion brand from $10k to $85k monthly revenue in 4 months using broad targeting and dynamic creative.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    metrics: [
      { label: 'ROAS', value: '4.8x', trend: 'up' },
      { label: 'Revenue Growth', value: '750%', trend: 'up' },
      { label: 'CPA Reduction', value: '32%', trend: 'up' }
    ]
  },
  {
    id: 'cs2',
    title: 'SaaS Lead Gen Campaign',
    category: 'Google Ads / B2B',
    description: 'Targeted high-intent B2B search terms for a Project Management tool, resulting in a significant decrease in cost per lead.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    metrics: [
      { label: 'Demo Bookings', value: '142/mo', trend: 'up' },
      { label: 'CPL', value: '$18', trend: 'up' },
      { label: 'CTR', value: '5.2%', trend: 'up' }
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 'exp1',
    company: 'NLIGHT TV Performance',
    role: 'Senior Performance Marketer',
    period: '2023 - Present',
    image: 'https://img.youtube.com/vi/wVL9Zr-smB0/maxresdefault.jpg',
    videoUrl: 'wVL9Zr-smB0',
    description: 'Leading data-driven media buying strategies, showcased through live strategy sessions and performance audits.',
    achievements: [
      'Engineered high-scale Meta ad strategies live.',
      'Implemented advanced attribution models.',
      'Documented $100k+ in managed client spend.'
    ]
  },
  {
    id: 'exp2',
    company: 'Growth Strategy Live',
    role: 'Digital Marketing Strategist',
    period: '2022 - 2023',
    image: 'https://img.youtube.com/vi/KHITrQHFvDE/maxresdefault.jpg',
    videoUrl: 'KHITrQHFvDE',
    description: 'Focusing on the intersection of creative strategy and technical marketing tracking to unlock scale.',
    achievements: [
      'Conducted deep-dive performance marketing workshops.',
      'Built end-to-end conversion funnels.',
      'Scaled brand authority through organic-paid synergy.'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'Luxe Apparel',
    content: 'The results were night and day. We finally have a predictable way to grow our business through paid social thanks to Digital Venky.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 't2',
    name: 'Michael Chen',
    role: 'Marketing Director',
    company: 'SaaSify',
    content: 'A true professional who understands both the data and the creative side. Venky is our go-to for performance audits.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=michael'
  },
  {
    id: 't3',
    name: 'David Rodriguez',
    role: 'Founder',
    company: 'FitTrack Global',
    content: "Working with Venky was the best decision for our Q4 scale. They engineered a 5.2x ROAS when we needed it most.",
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=david'
  },
  {
    id: 't4',
    name: 'Elena Gilbert',
    role: 'Head of Growth',
    company: 'Bloom Cosmetics',
    content: 'Our tracking was a complete mess before. Venky implemented GTM and GA4 flawlessly, giving us 100% data confidence.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];