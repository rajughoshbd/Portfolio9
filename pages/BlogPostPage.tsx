
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { INITIAL_BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    // Check localStorage first for admin-added posts
    const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
    const allPosts = [...storedPosts, ...INITIAL_BLOG_POSTS];
    const found = allPosts.find(p => p.slug === slug);
    if (found) setPost(found);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="pt-48 pb-24 text-center">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-primary font-bold">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/blog" className="inline-flex items-center text-primary font-bold mb-8 hover:-translate-x-1 transition-transform">
            <ArrowLeft size={20} className="mr-2" /> Back to Blog
          </Link>
          
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-[400px] object-cover rounded-[40px] shadow-2xl mb-12"
          />

          <div className="space-y-6">
            <div className="flex items-center space-x-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
              <span className="bg-primary/10 text-primary px-4 py-1 rounded-full">{post.category}</span>
              <span className="flex items-center"><Calendar size={16} className="mr-2 text-primary" /> {post.date}</span>
              <span className="flex items-center"><User size={16} className="mr-2 text-primary" /> {post.author}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
              {post.title}
            </h1>

            <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed space-y-6 pt-8 border-t border-slate-100">
              <p className="text-xl font-medium text-slate-800 italic">{post.excerpt}</p>
              {/* This is a mock content renderer */}
              <div className="whitespace-pre-wrap">{post.content}</div>
              
              <p>Search engine optimization (SEO) is not just a marketing tactic; it's a fundamental business strategy in the digital age. As algorithms become more sophisticated, focusing on user intent and high-quality entities becomes paramount.</p>
              
              <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-4">Key Takeaways</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Understanding Search Intent is 90% of the battle.</li>
                <li>Technical SEO provides the foundation for crawling and indexing.</li>
                <li>AI is a tool for scale, but human creativity ensures uniqueness.</li>
              </ul>
            </div>

            <div className="pt-12 mt-12 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 bg-slate-100 text-slate-500 rounded-xl text-xs font-bold uppercase tracking-wider">#{tag}</span>
                ))}
              </div>
              <div className="flex items-center space-x-4">
                <span className="font-bold text-slate-400">Share:</span>
                <button className="p-3 bg-slate-50 rounded-xl hover:bg-primary hover:text-white transition-all"><Facebook size={20}/></button>
                <button className="p-3 bg-slate-50 rounded-xl hover:bg-primary hover:text-white transition-all"><Twitter size={20}/></button>
                <button className="p-3 bg-slate-50 rounded-xl hover:bg-primary hover:text-white transition-all"><Linkedin size={20}/></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
