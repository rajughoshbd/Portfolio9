
import React from 'react';
import { CheckCircle, Award, Target, Zap, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Bio Section */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-[50px] overflow-hidden shadow-2xl border-[12px] border-white">
              <img src="https://picsum.photos/seed/raju/800/1000" alt="Raju Ghosh" className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary rounded-full -z-10 blur-3xl opacity-30" />
            <div className="absolute top-1/2 -left-10 w-48 h-48 bg-primary rounded-full -z-10 blur-2xl opacity-10" />
          </div>
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-secondary font-black tracking-widest uppercase text-sm">Meet Raju Ghosh</h2>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">Bangladesh's Leading <span className="text-primary">SEO Authority</span></h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              With over 7 years of specialized experience in organic search optimization, I help brands bridge the gap between their products and their ideal customers.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed">
              My journey started with a simple fascination: how do search engines think? Today, I translate that fascination into ROI-driven strategies for clients ranging from local startups to global conglomerates.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Certified Search Specialist",
                "7+ Years of Industry Experience",
                "100% White-Hat Techniques",
                "Data-Backed Decisions",
                "Tailored Industry Strategies",
                "24/7 Priority Support"
              ].map(item => (
                <div key={item} className="flex items-center space-x-3 text-slate-700 font-bold">
                  <CheckCircle className="text-primary" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          <div className="bg-slate-50 p-12 rounded-[40px] text-center space-y-6">
            <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold">The Mission</h3>
            <p className="text-slate-500">To empower businesses with transparent, ethical, and high-performance SEO that drives sustainable growth.</p>
          </div>
          <div className="bg-slate-900 p-12 rounded-[40px] text-center space-y-6 text-white">
            <div className="w-16 h-16 bg-secondary text-primary rounded-2xl flex items-center justify-center mx-auto shadow-xl">
              <Award size={32} />
            </div>
            <h3 className="text-2xl font-bold">The Vision</h3>
            <p className="text-slate-400">Setting the benchmark for search excellence in South Asia by integrating AI with human creativity.</p>
          </div>
          <div className="bg-slate-50 p-12 rounded-[40px] text-center space-y-6">
            <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl">
              <Zap size={32} />
            </div>
            <h3 className="text-2xl font-bold">The Goal</h3>
            <p className="text-slate-500">Helping our clients outrank their toughest competitors while maintaining maximum brand integrity.</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto space-y-16">
          <h2 className="text-4xl font-black text-center mb-16">My SEO Journey</h2>
          <div className="relative border-l-4 border-slate-100 ml-8 md:ml-0 space-y-12">
            {[
              { year: '2017', title: 'The Beginning', desc: 'Started as a freelance content writer, quickly transitioning into technical SEO.' },
              { year: '2019', title: 'Senior SEO Analyst', desc: 'Managed portfolios for major Bangladeshi IT firms and manufacturing units.' },
              { year: '2021', title: 'Independent Expert', desc: 'Founded Raju Ghosh SEO Services to provide boutique, high-impact consulting.' },
              { year: '2024', title: 'AI & Generative SEO Lead', desc: 'Pioneering AI-integrated search strategies in the Bangladesh market.' }
            ].map((milestone, idx) => (
              <div key={idx} className="relative pl-12">
                <div className="absolute -left-[14px] top-0 w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg" />
                <span className="text-primary font-black text-xl">{milestone.year}</span>
                <h4 className="text-2xl font-bold mt-2 mb-3">{milestone.title}</h4>
                <p className="text-slate-500 text-lg">{milestone.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
