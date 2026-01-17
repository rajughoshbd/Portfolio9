
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ShieldCheck, Zap, BarChart3, Globe, Star } from 'lucide-react';

interface ExpertiseProps {
  type: 'answer-engine' | 'semantic' | 'local' | 'ecommerce' | 'youngest';
}

const CONTENT_MAP = {
  'answer-engine': {
    title: 'Answer Engine Optimization (AEO) Expert',
    subtitle: 'Dominating AI-Powered Search results (Perplexity, ChatGPT, SGE)',
    description: 'AEO is the next frontier. I help your brand become the "Trusted Answer" for conversational AI agents.',
    benefits: ['Optimized for Google SGE', 'Increased Authority in Knowledge Graphs', 'Direct Citation in AI Responses'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
  },
  'semantic': {
    title: 'Semantic SEO Expert in Bangladesh',
    subtitle: 'Moving beyond keywords to Topical Authority',
    description: 'Build an unbreakable content ecosystem that search engines recognize as the definitive source for your niche.',
    benefits: ['Topical Cluster Mapping', 'Entity-Based Optimization', 'Improved Contextual Relevance'],
    image: 'https://images.unsplash.com/photo-1551288049-bbda48658a7d?auto=format&fit=crop&q=80&w=800'
  },
  'local': {
    title: 'Local SEO Specialist',
    subtitle: 'Rank #1 in Google Maps & Local Pack',
    description: 'Dominate your local market. I help businesses in Dhaka and beyond get found by customers in their immediate vicinity.',
    benefits: ['GMB Management & Optimization', 'Hyper-Local Citations', 'Localized Content Strategy'],
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800'
  },
  'ecommerce': {
    title: 'E-Commerce SEO Expert',
    subtitle: 'Drive Sales, Not Just Traffic',
    description: 'Convert searchers into shoppers. Specializing in Shopify, WooCommerce, and custom platforms to scale revenue.',
    benefits: ['Product Page Optimization', 'Category Hierarchy Strategy', 'Schema Markup for Products'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800'
  },
  'youngest': {
    title: 'Bangladesh’s Youngest Leading SEO Expert',
    subtitle: 'Fresh Perspectives, Modern Strategies',
    description: 'Combining youthful energy with deep technical expertise to deliver results that older agencies simply can’t match.',
    benefits: ['Agile Strategy Development', 'Early Adoption of SEO Tech', 'Unmatched Dedication to Results'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800'
  }
};

const ExpertisePage: React.FC<ExpertiseProps> = ({ type }) => {
  const content = CONTENT_MAP[type];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm">
              <Zap size={16} />
              <span>Specialized Expertise</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
              {content.title}
            </h1>
            <p className="text-2xl font-bold text-primary">{content.subtitle}</p>
            <p className="text-xl text-slate-600 leading-relaxed">
              {content.description} My methodology combines technical precision with strategic content to ensure your business stays ahead of the curve.
            </p>
            <div className="grid grid-cols-1 gap-4">
              {content.benefits.map((benefit, i) => (
                <div key={i} className="flex items-center space-x-3 text-slate-800 font-semibold text-lg">
                  <CheckCircle className="text-secondary" size={24} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <Link to="/contact" className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl hover:scale-105 transition-transform inline-block">
                Request a Custom Strategy
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="rounded-[60px] overflow-hidden shadow-2xl border-8 border-white relative z-10">
              <img src={content.image} alt={content.title} className="w-full aspect-[4/5] object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl z-20 flex items-center space-x-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <BarChart3 size={32} />
              </div>
              <div>
                <p className="text-slate-400 font-bold uppercase text-xs">Proven Growth</p>
                <p className="text-2xl font-black">+240% ROI</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[50px] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Globe size={24} />
              </div>
              <h3 className="text-2xl font-bold">Global Standards</h3>
              <p className="text-slate-400">Applying international SEO frameworks tailored for the specific nuances of the local market.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-2xl font-bold">Risk-Free SEO</h3>
              <p className="text-slate-400">Strictly white-hat techniques that protect your site from algorithmic penalties and updates.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Star size={24} />
              </div>
              <h3 className="text-2xl font-bold">Expert Consulting</h3>
              <p className="text-slate-400">Direct access to Raju Ghosh for strategic sessions and quarterly performance audits.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertisePage;
