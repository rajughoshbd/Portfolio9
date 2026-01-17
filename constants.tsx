
import React from 'react';
import { 
  Search, 
  Link, 
  Settings, 
  Database, 
  MapPin, 
  Cpu, 
  Youtube, 
  BarChart 
} from 'lucide-react';
import { Service, CaseStudy, Testimonial, BlogPost } from './types';

export const BRAND_COLORS = {
  primary: '#351EBF',
  secondary: '#FBBC04',
};

export const CONTACT_INFO = {
  phone: '+8801723512512',
  email: 'rkghosh12@gmail.com',
  address: 'Dhaka, Bangladesh',
  whatsapp: 'https://wa.me/8801723512512',
  social: {
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    instagram: '#'
  }
};

export const SERVICES: Service[] = [
  {
    id: 'on-page',
    title: 'On-Page SEO',
    description: 'Optimizing individual web pages to rank higher and earn more relevant traffic.',
    icon: 'Search',
    benefits: ['Content Optimization', 'Meta Tag Enhancements', 'Internal Linking Strategy']
  },
  {
    id: 'off-page',
    title: 'Off-Page SEO & Link Building',
    description: 'High-authority backlink strategies to boost your domain authority and rankings.',
    icon: 'Link',
    benefits: ['Guest Posting', 'Broken Link Building', 'Brand Mention Outreach']
  },
  {
    id: 'technical',
    title: 'Technical SEO & Audit',
    description: 'Ensuring search engines can crawl, index, and render your site perfectly.',
    icon: 'Settings',
    benefits: ['Core Web Vitals Fixes', 'Schema Markup', 'XML Sitemap Optimization']
  },
  {
    id: 'entity',
    title: 'Entity-Based SEO',
    description: 'Focusing on topics and concepts rather than just keywords for semantic relevance.',
    icon: 'Database',
    benefits: ['Knowledge Graph Integration', 'Contextual Relevance', 'Topic Cluster Design']
  },
  {
    id: 'local',
    title: 'Local SEO & GMB',
    description: 'Dominating local search results and Google Maps to drive physical traffic.',
    icon: 'MapPin',
    benefits: ['GMB Optimization', 'Local Citations', 'Review Management']
  },
  {
    id: 'generative',
    title: 'Generative SEO (AI)',
    description: 'AI-driven content strategies optimized for modern AI search engines.',
    icon: 'Cpu',
    benefits: ['AI Content Strategy', 'SGE Optimization', 'Natural Language Processing']
  },
  {
    id: 'youtube',
    title: 'YouTube SEO',
    description: 'Video optimization to rank on both YouTube and Google Video search.',
    icon: 'Youtube',
    benefits: ['Keyword Research', 'Video Retention Tips', 'Thumbnail Optimization']
  },
  {
    id: 'tracking',
    title: 'Tracking & Reporting',
    description: 'Comprehensive performance reporting using GA4 and Google Search Console.',
    icon: 'BarChart',
    benefits: ['Monthly KPI Reports', 'Competitor Analysis', 'Conversion Tracking']
  }
];

export const INITIAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    client: 'Sumi uPVC',
    title: '300% Growth in Manufacturing Leads',
    description: 'Comprehensive local and technical SEO strategy for a leading uPVC manufacturer.',
    image: 'https://picsum.photos/seed/sumi/800/600',
    logo: 'S',
    metrics: [
      { label: 'Organic Traffic', value: '300%', growth: '+20k/mo' },
      { label: 'Keyword Rankings', value: '45+', growth: 'Top 3' }
    ]
  },
  {
    id: '2',
    client: 'Creative IT Firm',
    title: 'Global Traffic Surge',
    description: 'Targeting international keywords for educational and service-based queries.',
    image: 'https://picsum.photos/seed/creativeit/800/600',
    logo: 'C',
    metrics: [
      { label: 'Global Reach', value: '150k', growth: '+500%' },
      { label: 'Leads Generated', value: '1.2k', growth: 'Monthly' }
    ]
  },
  {
    id: '3',
    client: 'Majumder Group',
    title: 'Local Real Estate Dominance',
    description: 'Dominating local real estate search terms in Bangladesh with hyper-local SEO.',
    image: 'https://picsum.photos/seed/majumder/800/600',
    logo: 'M',
    metrics: [
      { label: 'Local Visibility', value: '88%', growth: 'Area-wide' },
      { label: 'Calls from GMB', value: '450', growth: 'Monthly' }
    ]
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of SEO in the Era of Generative AI',
    slug: 'future-of-seo-ai',
    excerpt: 'How ChatGPT and Google SGE are changing the search landscape forever.',
    content: 'Long form content about AI SEO...',
    category: 'AI SEO',
    tags: ['AI', 'SGE', '2024'],
    image: 'https://picsum.photos/seed/ai-seo/800/500',
    date: '2024-03-20',
    author: 'Raju Ghosh'
  },
  {
    id: '2',
    title: '10 Technical SEO Audit Steps for 2024',
    slug: 'technical-seo-audit-2024',
    excerpt: 'Is your website leaking traffic? Follow this checklist to ensure peak performance.',
    content: 'Technical details here...',
    category: 'Technical SEO',
    tags: ['Audit', 'Ranking', 'Technical'],
    image: 'https://picsum.photos/seed/tech-seo/800/500',
    date: '2024-03-15',
    author: 'Raju Ghosh'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Asifur Rahman',
    role: 'CEO',
    company: 'Sumi uPVC',
    content: 'Raju is hands down the best SEO expert in Bangladesh. Our organic traffic skyrocketed within months.',
    image: 'https://picsum.photos/seed/person1/100/100'
  },
  {
    id: '2',
    name: 'Tamim Iqbal',
    role: 'Marketing Manager',
    company: 'A K Trade International',
    content: 'Working with Raju was a game changer for our business. Professional, results-oriented, and ethical.',
    image: 'https://picsum.photos/seed/person2/100/100'
  }
];
