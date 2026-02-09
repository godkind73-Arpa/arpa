
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
          Manage your world <br />
          <span className="text-indigo-600">All in one place.</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-lg mx-auto leading-relaxed">
          The ultimate utility dashboard for your tasks and social content. 
          Integrated with Arpa to keep you synced.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
        <Link 
          to="/todos" 
          className="flex flex-col items-center p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition-all group border-slate-200"
        >
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <span className="font-semibold text-slate-900">Task Manager</span>
          <span className="text-sm text-slate-500 mt-1">Checklist & Todos</span>
        </Link>

        <Link 
          to="/posts" 
          className="flex flex-col items-center p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition-all group border-slate-200"
        >
          <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <span className="font-semibold text-slate-900">Post Feed</span>
          <span className="text-sm text-slate-500 mt-1">Explore Community</span>
        </Link>
      </div>

      <div className="pt-12">
        <img 
          src="https://picsum.photos/800/400" 
          alt="Dashboard Preview" 
          className="rounded-3xl shadow-2xl border-8 border-white/50"
        />
      </div>
    </div>
  );
};

export default Home;
