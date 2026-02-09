
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';

interface PostsPageProps {
  posts: Post[];
  onToggleFavorite: (id: number) => void;
  onAddPost: (title: string, body: string) => void;
  isLoading: boolean;
}

const PostsPage: React.FC<PostsPageProps> = ({ posts, onToggleFavorite, onAddPost, isLoading }) => {
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', body: '' });

  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.body.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.body.trim()) return;
    onAddPost(newPost.title.trim(), newPost.body.trim());
    setNewPost({ title: '', body: '' });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Community Feed</h2>
          <p className="text-slate-500 text-sm mt-1">Discover what others are saying.</p>
        </div>
        
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-md shadow-indigo-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          <span>Share Story</span>
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 shadow-xl animate-in zoom-in duration-300">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Headline</label>
              <input
                type="text"
                placeholder="Catchy title..."
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none border-slate-200"
                value={newPost.title}
                onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Content</label>
              <textarea
                rows={3}
                placeholder="Tell your story..."
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none border-slate-200"
                value={newPost.body}
                onChange={(e) => setNewPost({...newPost, body: e.target.value})}
                required
              />
            </div>
            <div className="flex space-x-3">
              <button 
                type="submit" 
                className="bg-indigo-600 text-white px-8 py-2.5 rounded-xl font-bold"
              >
                Publish Post
              </button>
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                className="text-slate-500 font-medium px-4"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="relative">
        <input
          type="text"
          placeholder="Search by title or content..."
          className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-50/50 outline-none text-lg transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <svg className="h-6 w-6 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          [1,2,3,4,5,6].map(i => (
            <div key={i} className="h-64 bg-slate-200 animate-pulse rounded-3xl"></div>
          ))
        ) : filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <div 
              key={post.id}
              className="group bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center">
                    <span className="text-indigo-600 font-bold">#</span>
                  </div>
                  <button 
                    onClick={() => onToggleFavorite(post.id)}
                    className={`p-2 rounded-xl transition-colors ${
                      post.isFavorite ? 'text-rose-500 bg-rose-50' : 'text-slate-300 hover:text-rose-400'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={post.isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed mb-6">
                  {post.body}
                </p>
              </div>
              
              <Link 
                to={`/posts/${post.id}`}
                className="flex items-center justify-between py-3 px-4 bg-slate-50 rounded-2xl group-hover:bg-indigo-600 transition-colors"
              >
                <span className="text-sm font-semibold text-slate-700 group-hover:text-white transition-colors">Read Details</span>
                <svg className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <h3 className="text-2xl font-bold text-slate-400">No posts matched your search</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostsPage;
