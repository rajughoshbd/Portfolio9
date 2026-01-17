
import React, { useState, useEffect, useRef } from 'react';
import { LogIn, Plus, Trash2, Edit3, MessageSquare, Layout, FileText, Settings, X, Save, Image as ImageIcon, Upload } from 'lucide-react';
import { BlogPost, ContactSubmission } from '../types';
import { INITIAL_BLOG_POSTS } from '../constants';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'blog' | 'submissions'>('blog');
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Form State for Blog
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost>>({
    title: '', excerpt: '', content: '', category: 'General SEO', tags: [], image: 'https://picsum.photos/seed/new/800/500', author: 'Raju Ghosh'
  });

  useEffect(() => {
    // Load Submissions
    const savedSubs = localStorage.getItem('contactSubmissions');
    if (savedSubs) setSubmissions(JSON.parse(savedSubs));

    // Load Blog Posts
    const savedPosts = localStorage.getItem('blogPosts');
    if (savedPosts) {
      setBlogPosts([...JSON.parse(savedPosts), ...INITIAL_BLOG_POSTS]);
    } else {
      setBlogPosts(INITIAL_BLOG_POSTS);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'raju123') {
      setIsLoggedIn(true);
    } else {
      alert('Wrong password! (Hint: raju123)');
    }
  };

  const deleteSubmission = (id: string) => {
    const updated = submissions.filter(s => s.id !== id);
    setSubmissions(updated);
    localStorage.setItem('contactSubmissions', JSON.stringify(updated));
  };

  const deletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      const stored = JSON.parse(localStorage.getItem('blogPosts') || '[]');
      const updatedStored = stored.filter((p: BlogPost) => p.id !== id);
      localStorage.setItem('blogPosts', JSON.stringify(updatedStored));
      setBlogPosts(blogPosts.filter(p => p.id !== id));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentPost({ ...currentPost, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const savePost = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = currentPost.title?.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') || 'new-post';
    const newPost: BlogPost = {
      id: currentPost.id || Date.now().toString(),
      title: currentPost.title || 'Untitled',
      excerpt: currentPost.excerpt || '',
      content: currentPost.content || '',
      category: currentPost.category || 'SEO',
      tags: currentPost.tags || [],
      image: currentPost.image || 'https://picsum.photos/seed/post/800/500',
      date: new Date().toISOString().split('T')[0],
      slug: slug,
      author: 'Raju Ghosh'
    };

    const stored = JSON.parse(localStorage.getItem('blogPosts') || '[]');
    let updatedStored;
    if (currentPost.id) {
      updatedStored = stored.map((p: BlogPost) => p.id === currentPost.id ? newPost : p);
    } else {
      updatedStored = [newPost, ...stored];
    }

    localStorage.setItem('blogPosts', JSON.stringify(updatedStored));
    setBlogPosts(prev => {
        const filtered = prev.filter(p => p.id !== currentPost.id);
        const all = [newPost, ...filtered];
        // Sort by date or id to maintain some order
        return all;
    });
    setIsEditing(false);
    setCurrentPost({ title: '', excerpt: '', content: '', category: 'General SEO', tags: [], image: 'https://picsum.photos/seed/new/800/500', author: 'Raju Ghosh' });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-48 bg-slate-100 flex items-center justify-center px-4">
        <div className="bg-white p-10 rounded-[40px] shadow-2xl w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black">Admin Login</h1>
            <p className="text-slate-500">Enter password to access the panel</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center space-x-2">
              <LogIn size={20} />
              <span>Login</span>
            </button>
          </form>
          <p className="text-center text-xs text-slate-400">Password is 'raju123'</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="bg-white p-6 rounded-[32px] shadow-sm space-y-2 sticky top-32">
              <button 
                onClick={() => { setActiveTab('blog'); setIsEditing(false); }}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === 'blog' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <FileText size={20} />
                <span>Manage Blog</span>
              </button>
              <button 
                onClick={() => { setActiveTab('submissions'); setIsEditing(false); }}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === 'submissions' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <MessageSquare size={20} />
                <span>Submissions</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-50">
                <Layout size={20} />
                <span>Case Studies</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-50">
                <Settings size={20} />
                <span>Settings</span>
              </button>
              <button onClick={() => setIsLoggedIn(false)} className="w-full text-left px-6 py-4 text-red-400 font-bold hover:bg-red-50 rounded-2xl transition-all">Logout</button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:w-3/4 space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-black capitalize">{isEditing ? 'Editor' : activeTab} Management</h2>
              {activeTab === 'blog' && !isEditing && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="bg-secondary text-primary font-black px-6 py-3 rounded-xl flex items-center space-x-2 hover:scale-105 transition-transform shadow-lg"
                >
                  <Plus size={20} />
                  <span>Create New Post</span>
                </button>
              )}
            </div>

            {isEditing ? (
              <div className="bg-white p-10 rounded-[40px] shadow-xl border border-slate-100">
                <form onSubmit={savePost} className="space-y-6">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold">{currentPost.id ? 'Edit Post' : 'New Post'}</h3>
                    <button type="button" onClick={() => setIsEditing(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200"><X size={24} /></button>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Title</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold text-lg"
                      value={currentPost.title}
                      onChange={e => setCurrentPost({...currentPost, title: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Category</label>
                        <select 
                          className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none"
                          value={currentPost.category}
                          onChange={e => setCurrentPost({...currentPost, category: e.target.value})}
                        >
                          <option>Technical SEO</option>
                          <option>AI & SEO</option>
                          <option>Link Building</option>
                          <option>Local SEO</option>
                          <option>E-Commerce SEO</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                          <ImageIcon size={14} /> Feature Image (URL or Upload)
                        </label>
                        <div className="flex gap-4">
                          <input 
                            type="text" 
                            placeholder="https://..."
                            className="flex-grow px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none"
                            value={currentPost.image}
                            onChange={e => setCurrentPost({...currentPost, image: e.target.value})}
                          />
                          <button 
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-white border-2 border-primary text-primary font-bold px-6 py-4 rounded-2xl hover:bg-primary hover:text-white transition-all flex items-center gap-2 shrink-0"
                          >
                            <Upload size={20} />
                            <span>Upload</span>
                          </button>
                          <input 
                            type="file" 
                            ref={fileInputRef}
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleImageUpload} 
                          />
                        </div>
                      </div>
                  </div>
                  
                  {/* Image Preview */}
                  {currentPost.image && (
                    <div className="mt-4 rounded-2xl overflow-hidden border border-slate-200 relative group aspect-video max-h-80">
                      <img src={currentPost.image} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white font-bold">Image Preview</span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Excerpt</label>
                    <textarea 
                      required
                      rows={2}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none resize-none"
                      value={currentPost.excerpt}
                      onChange={e => setCurrentPost({...currentPost, excerpt: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Content (Markdown supported)</label>
                    <textarea 
                      required
                      rows={10}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none resize-none"
                      value={currentPost.content}
                      onChange={e => setCurrentPost({...currentPost, content: e.target.value})}
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white font-black py-5 rounded-2xl text-xl shadow-lg flex items-center justify-center space-x-2 hover:bg-opacity-90 transition-all">
                    <Save size={24} />
                    <span>Save Blog Post</span>
                  </button>
                </form>
              </div>
            ) : activeTab === 'submissions' ? (
              <div className="space-y-4">
                {submissions.length === 0 ? (
                  <div className="bg-white p-20 rounded-[40px] text-center space-y-4">
                    <p className="text-slate-400 font-bold">No submissions yet.</p>
                  </div>
                ) : (
                  submissions.map(sub => (
                    <div key={sub.id} className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex justify-between items-start">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                          <h4 className="text-xl font-bold">{sub.name}</h4>
                          <span className="text-xs bg-slate-100 px-3 py-1 rounded-full text-slate-500 font-bold">{new Date(sub.timestamp).toLocaleDateString()}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm font-medium text-slate-500">
                          <p>Email: <span className="text-slate-900">{sub.email}</span></p>
                          <p>Phone: <span className="text-slate-900">{sub.phone}</span></p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl italic text-slate-600">
                          "{sub.message}"
                        </div>
                      </div>
                      <button 
                        onClick={() => deleteSubmission(sub.id)}
                        className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={24} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-8 py-6 font-bold text-slate-400 uppercase tracking-widest text-xs">Title</th>
                      <th className="px-8 py-6 font-bold text-slate-400 uppercase tracking-widest text-xs">Date</th>
                      <th className="px-8 py-6 font-bold text-slate-400 uppercase tracking-widest text-xs">Category</th>
                      <th className="px-8 py-6 font-bold text-slate-400 uppercase tracking-widest text-xs text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {blogPosts.map(post => (
                      <tr key={post.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                           <div className="flex items-center space-x-4">
                             <img src={post.image} className="w-12 h-12 rounded-lg object-cover" />
                             <span className="font-bold line-clamp-1">{post.title}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6 text-slate-500">{post.date}</td>
                        <td className="px-8 py-6">
                          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">{post.category}</span>
                        </td>
                        <td className="px-8 py-6 text-right space-x-2">
                          <button onClick={() => { setCurrentPost(post); setIsEditing(true); }} className="text-slate-400 hover:text-primary p-2 transition-colors"><Edit3 size={20} /></button>
                          <button onClick={() => deletePost(post.id)} className="text-slate-400 hover:text-red-500 p-2 transition-colors"><Trash2 size={20} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Admin;
