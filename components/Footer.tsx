
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter, ArrowRight, Lock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-secondary font-black text-xl italic">RG</span>
              </div>
              <span className="font-bold text-2xl">Raju Ghosh</span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Leading SEO Expert in Bangladesh with over 7 years of experience in helping businesses dominate search engine rankings globally.
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.social.facebook} className="p-2 bg-slate-800 rounded-lg hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href={CONTACT_INFO.social.linkedin} className="p-2 bg-slate-800 rounded-lg hover:bg-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={CONTACT_INFO.social.twitter} className="p-2 bg-slate-800 rounded-lg hover:bg-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b border-slate-700 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-400 hover:text-secondary flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all" /> About Raju</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-secondary flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all" /> Services</Link></li>
              <li><Link to="/portfolio" className="text-slate-400 hover:text-secondary flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all" /> Case Studies</Link></li>
              <li><Link to="/blog" className="text-slate-400 hover:text-secondary flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all" /> SEO Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b border-slate-700 pb-2 inline-block">SEO Services</h3>
            <ul className="space-y-4">
              <li className="text-slate-400">Technical SEO Audit</li>
              <li className="text-slate-400">Off-Page Link Building</li>
              <li className="text-slate-400">Local GMB Optimization</li>
              <li className="text-slate-400">Generative AI SEO</li>
              <li className="text-slate-400">Monthly Ranking Reports</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b border-slate-700 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-5">
              <li className="flex items-start space-x-3 text-slate-400">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Phone className="text-secondary shrink-0" size={20} />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Mail className="text-secondary shrink-0" size={20} />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm gap-4">
          <p>© {new Date().getFullYear()} Raju Ghosh SEO Expert. All Rights Reserved.</p>
          <Link to="/admin" className="flex items-center space-x-1 hover:text-secondary transition-colors opacity-50 hover:opacity-100">
            <Lock size={12} />
            <span>Admin Login</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
