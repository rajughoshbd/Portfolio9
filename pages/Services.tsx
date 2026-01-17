
import React from 'react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';
import { CheckCircle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900">Expert SEO Services</h1>
          <p className="text-xl text-slate-500">I offer a comprehensive suite of search engine optimization services designed to drive measurable growth and revenue.</p>
        </div>

        <div className="grid grid-cols-1 gap-20">
          {SERVICES.map((service, idx) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.Search;
            const isEven = idx % 2 === 0;

            return (
              <div key={service.id} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
                <div className="flex-1 space-y-8">
                  <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl">
                    <IconComponent size={32} />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900">{service.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {service.description} Our approach ensures that every aspect of {service.title} is handled with 
                    data-driven precision and ethical white-hat techniques.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-center space-x-3 text-slate-700 font-medium">
                        <CheckCircle className="text-secondary shrink-0" size={20} />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center bg-primary text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
                  >
                    Consult for {service.title} <ChevronRight size={20} className="ml-2" />
                  </Link>
                </div>
                <div className="flex-1 w-full">
                  <div className="aspect-square bg-slate-100 rounded-[50px] overflow-hidden shadow-2xl relative">
                    <img 
                      src={`https://picsum.photos/seed/${service.id}/800/800`} 
                      alt={service.title} 
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
