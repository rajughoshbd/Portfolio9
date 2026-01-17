
import React from 'react';
import { INITIAL_CASE_STUDIES } from '../constants';
import { TrendingUp, ArrowUpRight, CheckCircle } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900">Case Studies & Results</h1>
          <p className="text-xl text-slate-500">Real results for real businesses. Browse through my recent projects and see how I've helped clients achieve search engine dominance.</p>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {INITIAL_CASE_STUDIES.map((study) => (
            <div key={study.id} className="bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden flex flex-col lg:flex-row">
              <div className="lg:w-1/2 relative h-80 lg:h-auto">
                <img src={study.image} alt={study.client} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-primary/20" />
              </div>
              <div className="lg:w-1/2 p-10 lg:p-16 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-secondary text-primary rounded-xl flex items-center justify-center font-black text-xl shadow-inner">
                      {study.logo}
                    </div>
                    <span className="font-bold text-slate-400 uppercase tracking-widest text-sm">{study.client}</span>
                  </div>
                  <TrendingUp className="text-green-500" size={32} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 leading-tight">{study.title}</h2>
                <p className="text-lg text-slate-600 leading-relaxed">{study.description}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-y border-slate-100">
                  {study.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="space-y-1">
                      <p className="text-4xl font-black text-primary">{metric.value}</p>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{metric.label}</p>
                      <p className="text-green-600 font-bold flex items-center">
                        <ArrowUpRight size={16} className="mr-1" /> {metric.growth}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs">Core Strategy</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Technical Fixes', 'Niche Backlinks', 'Entity-SEO'].map((tag) => (
                      <span key={tag} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-sm font-semibold flex items-center">
                        <CheckCircle size={14} className="mr-2 text-primary" /> {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
