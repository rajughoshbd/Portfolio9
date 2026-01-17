
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';
import { Search, ChevronRight, Calendar, User } from 'lucide-react';

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
    setPosts([...storedPosts, ...INITIAL_BLOG_POSTS]);
  }, []);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900">SEO Insights & Blog</h1>
          <p className="text-xl text-slate-500">Expert advice on SEO, digital marketing, and the future of search.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="lg:w-2/3 space-y-12">
            {posts.map(post => (
              <article key={post.id} className="bg-white rounded-[32px] overflow-hidden shadow-lg border border-slate-100 group flex flex-col md:flex-row">
                <Link to={`/blog/${post.slug}`} className="md:w-2/5 relative h-64 md:h-auto overflow-hidden block">
                  <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest">
                    {post.category}
                  </div>
                </Link>
                <div className="md:w-3/5 p-8 lg:p-12 space-y-4">
                  <div className="flex items-center space-x-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span className="flex items-center"><Calendar size={14} className="mr-1 text-primary" /> {post.date}</span>
                    <span className="flex items-center"><User size={14} className="mr-1 text-primary" /> {post.author}</span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 leading-tight group-hover:text-primary transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-slate-500 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link to={`/blog/${post.slug}`} className="inline-flex items-center font-bold text-primary hover:underline pt-2">
                    Read Article <ChevronRight size={18} className="ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3 space-y-12">
            {/* Search */}
            <div className="bg-slate-900 p-8 rounded-[32px] text-white">
              <h3 className="text-xl font-bold mb-6">Search Blog</h3>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Keyword..." 
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-6 border-b pb-4">Categories</h3>
              <ul className="space-y-4">
                {['Technical SEO', 'AI & SEO', 'Link Building', 'Local SEO', 'Case Studies'].map(cat => (
                  <li key={cat}>
                    <button className="w-full flex justify-between items-center text-slate-600 hover:text-primary font-bold group transition-colors">
                      {cat}
                      <span className="bg-slate-50 text-slate-400 px-2 py-1 rounded text-xs group-hover:bg-primary group-hover:text-white transition-colors">12</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Posts */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-6 border-b pb-4">Recent Posts</h3>
              <div className="space-y-6">
                {posts.slice(0, 3).map(p => (
                  <Link to={`/blog/${p.slug}`} key={p.id} className="flex gap-4 group">
                    <img src={p.image} alt={p.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight line-clamp-2">{p.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{p.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-secondary p-10 rounded-[32px] text-primary">
              <h3 className="text-2xl font-black mb-4">SEO Newsletter</h3>
              <p className="font-medium mb-6">Get the latest SEO strategies delivered to your inbox.</p>
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-white px-6 py-4 rounded-xl mb-4 focus:outline-none"
              />
              <button className="w-full bg-primary text-white font-black py-4 rounded-xl hover:bg-slate-900 transition-colors">
                Subscribe Now
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Blog;
