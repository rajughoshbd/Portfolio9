
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Facebook, Linkedin, Twitter, Mail, Phone, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../constants.tsx';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close menus on route change
    setIsOpen(false);
    setDropdownOpen(false);
    setMobileExpertiseOpen(false);
    // Reset body scroll
    document.body.style.overflow = 'unset';
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileMenu = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
  ];

  const expertises = [
    { name: 'Answer Engine Expert', path: '/answer-engine-expert' },
    { name: 'Semantic SEO Expert', path: '/semantic-seo-expert' },
    { name: 'Local SEO Expert', path: '/local-seo-expert' },
    { name: 'E-commerce SEO Expert', path: '/e-commerce-seo-expert' },
    { name: 'Youngest SEO Expert', path: '/youngest-seo-expert' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
            <span className="text-secondary font-black text-2xl italic">RG</span>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl leading-none text-slate-900 tracking-tight">Raju Ghosh</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-black">SEO Elite Strategy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-black uppercase tracking-widest hover:text-primary transition-all relative group ${
                location.pathname === link.path ? 'text-primary' : 'text-slate-500'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
          ))}
          
          {/* Expertise Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button 
              onMouseEnter={() => setDropdownOpen(true)}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center space-x-1 text-sm font-black uppercase tracking-widest transition-all ${dropdownOpen || location.pathname.includes('-expert') ? 'text-primary' : 'text-slate-500'}`}
            >
              <span>Expertise</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Elegant Desktop Dropdown */}
            <div 
              className={`absolute top-full right-0 mt-4 w-72 bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden py-3 transition-all duration-300 origin-top-right ${
                dropdownOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
              }`}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              {expertises.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center justify-between px-6 py-4 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-primary transition-all group"
                >
                  <span>{item.name}</span>
                  <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>

          <Link 
            to="/contact" 
            className="bg-primary text-white px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest hover:shadow-[0_20px_40px_-10px_rgba(53,30,191,0.4)] transition-all transform hover:-translate-y-1"
          >
            Free SEO Audit
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`lg:hidden relative z-[110] w-12 h-12 flex items-center justify-center rounded-2xl transition-all ${isOpen ? 'bg-primary text-white' : 'bg-slate-100 text-slate-900'}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Modern Mobile Navigation Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] transition-opacity duration-500 lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleMobileMenu}
      />
      
      <div 
        className={`fixed top-0 right-0 w-full max-w-md h-full bg-white z-[105] shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] transform lg:hidden flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Mobile Menu Content */}
        <div className="flex-1 overflow-y-auto pt-32 pb-10 px-10">
          <nav className="space-y-6">
            {navLinks.map((link, i) => (
              <div 
                key={link.path}
                className={`transition-all duration-500 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Link
                  to={link.path}
                  className={`text-4xl font-black tracking-tighter block ${
                    location.pathname === link.path ? 'text-primary' : 'text-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
              </div>
            ))}
            
            {/* Mobile Expertise Accordion */}
            <div 
              className={`transition-all duration-500 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${navLinks.length * 100}ms` }}
            >
              <button 
                onClick={() => setMobileExpertiseOpen(!mobileExpertiseOpen)}
                className="w-full flex items-center justify-between py-2 text-4xl font-black tracking-tighter text-slate-900 border-b-2 border-slate-50"
              >
                <span>Expertise</span>
                <ChevronDown size={32} className={`transition-transform duration-300 ${mobileExpertiseOpen ? 'rotate-180 text-primary' : 'text-slate-300'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-500 ${mobileExpertiseOpen ? 'max-h-[500px] mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="flex flex-col space-y-4 pl-4 border-l-4 border-primary/20">
                  {expertises.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="text-xl font-bold text-slate-500 hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Contact Details in Menu */}
          <div className={`mt-20 space-y-6 transition-all duration-700 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`} style={{ transitionDelay: '600ms' }}>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Direct Contact</p>
            <div className="space-y-4">
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center space-x-4 text-slate-600 hover:text-primary group">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Mail size={20} />
                </div>
                <span className="font-bold">{CONTACT_INFO.email}</span>
              </a>
              <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center space-x-4 text-slate-600 hover:text-primary group">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Phone size={20} />
                </div>
                <span className="font-bold">{CONTACT_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Menu Footer */}
        <div className="p-10 bg-slate-50 border-t border-slate-100 space-y-8">
          <div className="flex justify-center space-x-6">
            <a href="#" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary hover:shadow-lg transition-all"><Facebook size={24} /></a>
            <a href="#" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary hover:shadow-lg transition-all"><Linkedin size={24} /></a>
            <a href="#" className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary hover:shadow-lg transition-all"><Twitter size={24} /></a>
          </div>
          <Link 
            to="/contact" 
            className="w-full bg-primary text-white text-center py-5 rounded-2xl font-black text-lg shadow-xl block hover:bg-slate-900 transition-colors"
          >
            Get Free SEO Audit
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
