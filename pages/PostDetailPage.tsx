
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Post } from '../types';

interface PostDetailPageProps {
  posts: Post[];
  onToggleFavorite: (id: number) => void;
}

const PostDetailPage: React.FC<PostDetailPageProps> = ({ posts, onToggleFavorite }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const post = posts.find(p => p.id === Number(id));

  if (!post) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-800">Post not found</h2>
        <Link to="/posts" className="text-indigo-600 font-medium mt-4 inline-block underline">Return to Feed</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigate('/posts')}
          className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500 group-hover:text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <span className="font-semibold text-slate-500">Back to Community</span>
      </div>

      <article className="bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-12 shadow-2xl space-y-8">
        <header className="space-y-6">
          <div className="flex justify-between items-start">
            <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">
              Trending Insight
            </span>
            <button 
              onClick={() => onToggleFavorite(post.id)}
              className={`p-3 rounded-2xl transition-all ${
                post.isFavorite ? 'text-rose-500 bg-rose-50' : 'text-slate-300 bg-slate-50 hover:text-rose-400'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill={post.isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center space-x-4">
             <img src={`https://picsum.photos/seed/${post.userId}/100/100`} alt="Author" className="w-12 h-12 rounded-full ring-4 ring-slate-50" />
             <div>
               <p className="font-bold text-slate-900">User #{post.userId}</p>
               <p className="text-sm text-slate-500">Verified Contributor</p>
             </div>
          </div>
        </header>

        <div className="prose prose-indigo max-w-none">
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-indigo-600">
            {post.body} {post.body} {post.body}
          </p>
          <div className="my-10 rounded-3xl overflow-hidden shadow-lg border-8 border-slate-50">
            <img src={`https://picsum.photos/seed/${post.id}/800/400`} alt="Featured" className="w-full object-cover h-64 md:h-80" />
          </div>
          <p className="text-lg text-slate-600 leading-relaxed">
            This detailed view allows community members to engage deeper with the content. We simulate long-form content by duplicating the body string to showcase the layout integrity. Arpa provides the hub, and the experience is seamless.
          </p>
        </div>

        <div className="pt-10 border-t border-slate-100 flex flex-wrap gap-2">
          {['Analysis', 'Community', 'JSONPlaceholder', 'React'].map(tag => (
            <span key={tag} className="px-4 py-2 bg-slate-50 text-slate-500 rounded-xl text-sm font-medium hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
      </article>

      <div className="bg-indigo-600 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-lg">
        <div className="mb-4 md:mb-0">
          <h3 className="text-2xl font-bold">Loved this post?</h3>
          <p className="text-indigo-100">Subscribe to get the latest updates directly in your Arpa hub.</p>
        </div>
        <button className="bg-white text-indigo-600 px-8 py-3 rounded-2xl font-bold hover:bg-indigo-50 transition-colors shadow-xl">
          Subscribe Now
        </button>
      </div>
    </div>
  );
};

export default PostDetailPage;
