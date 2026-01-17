
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  Search, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Star,
  ExternalLink
} from 'lucide-react';
import { SERVICES, INITIAL_CASE_STUDIES, TESTIMONIALS, INITIAL_BLOG_POSTS } from '../constants.tsx';
import { BlogPost } from '../types.ts';
import * as Icons from 'lucide-react';

const Home: React.FC = () => {
  const [latestPosts, setLatestPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
    setLatestPosts([...storedPosts, ...INITIAL_BLOG_POSTS].slice(0, 3));
  }, []);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-slate-100/50 skew-x-12 translate-x-20 rounded-l-[100px] hidden md:block" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-8 animate-fadeIn">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm">
                <TrendingUp size={16} />
                <span>#1 SEO Agency in Bangladesh</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Raju Ghosh – <span className="text-primary">Best SEO Expert</span> in Bangladesh
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
                Unlock unstoppable organic growth with data-driven <span className="font-bold text-slate-900">On-Page</span>, <span className="font-bold text-slate-900">Technical SEO</span>, and <span className="font-bold text-slate-900">AI-Powered</span> search strategies.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:-translate-y-1">
                  Book Free Consultation
                </Link>
                <a href="https://wa.me/8801723512512" className="bg-white border-2 border-primary text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary hover:text-white transition-all">
                  WhatsApp Chat
                </a>
              </div>
              <div className="flex items-center space-x-6 text-slate-500 font-medium">
                <div className="flex items-center space-x-2"><CheckCircle className="text-secondary" size={20} /> <span>White-Hat SEO</span></div>
                <div className="flex items-center space-x-2"><CheckCircle className="text-secondary" size={20} /> <span>100+ Projects Done</span></div>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img src="https://picsum.photos/seed/seo-expert/800/800" alt="Raju Ghosh SEO Specialist" className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-secondary text-primary font-black px-6 py-4 rounded-2xl shadow-xl z-20 animate-bounce">
                7+ Years Exp.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => {
              const IconComponent = (Icons as any)[service.icon] || Search;
              return (
                <div key={service.id} className="group p-8 rounded-3xl border border-slate-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white flex flex-col h-full">
                  <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-slate-500 mb-6 flex-grow">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
