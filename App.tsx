
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import WhatsAppButton from './components/WhatsAppButton.tsx';
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import Services from './pages/Services.tsx';
import Portfolio from './pages/Portfolio.tsx';
import Blog from './pages/Blog.tsx';
import BlogPostPage from './pages/BlogPostPage.tsx';
import Contact from './pages/Contact.tsx';
import Admin from './pages/Admin.tsx';
import ExpertisePage from './pages/ExpertisePage.tsx';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            
            {/* Specific SEO Expertise Landing Pages */}
            <Route path="/answer-engine-expert" element={<ExpertisePage type="answer-engine" />} />
            <Route path="/semantic-seo-expert" element={<ExpertisePage type="semantic" />} />
            <Route path="/local-seo-expert" element={<ExpertisePage type="local" />} />
            <Route path="/e-commerce-seo-expert" element={<ExpertisePage type="ecommerce" />} />
            <Route path="/youngest-seo-expert" element={<ExpertisePage type="youngest" />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;
