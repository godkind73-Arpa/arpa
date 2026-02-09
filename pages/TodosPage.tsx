
import React, { useState, useMemo } from 'react';
import { Todo } from '../types';

interface TodosPageProps {
  todos: Todo[];
  onToggleComplete: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onAddTodo: (title: string) => void;
  isLoading: boolean;
}

const TodosPage: React.FC<TodosPageProps> = ({ todos, onToggleComplete, onToggleFavorite, onAddTodo, isLoading }) => {
  const [search, setSearch] = useState('');
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [filter, setFilter] = useState<'all' | 'completed' | 'active' | 'favorites'>('all');

  const filteredTodos = useMemo(() => {
    return todos.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
      if (filter === 'completed') return matchesSearch && t.completed;
      if (filter === 'active') return matchesSearch && !t.completed;
      if (filter === 'favorites') return matchesSearch && t.isFavorite;
      return matchesSearch;
    });
  }, [todos, search, filter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;
    onAddTodo(newTodoTitle.trim());
    setNewTodoTitle('');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-bold text-slate-900">Task Tracker</h2>
        
        <form onSubmit={handleSubmit} className="flex gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="What needs to be done?"
            className="flex-grow md:w-64 border rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            required
          />
          <button 
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-medium transition-colors shadow-md shadow-indigo-200"
          >
            Add
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search tasks..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <svg className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto">
          {(['all', 'active', 'completed', 'favorites'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                filter === f 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="flex flex-col space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-slate-200 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : filteredTodos.length > 0 ? (
          filteredTodos.map(todo => (
            <div 
              key={todo.id}
              className={`group flex items-center justify-between p-4 bg-white border rounded-2xl transition-all ${
                todo.completed ? 'opacity-60 bg-slate-50' : 'hover:border-indigo-200'
              }`}
            >
              <div className="flex items-center space-x-4 flex-grow">
                <button 
                  onClick={() => onToggleComplete(todo.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    todo.completed 
                      ? 'bg-indigo-600 border-indigo-600 text-white' 
                      : 'border-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {todo.completed && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                </button>
                <span className={`text-slate-800 font-medium ${todo.completed ? 'line-through decoration-slate-400' : ''}`}>
                  {todo.title}
                </span>
              </div>
              
              <button 
                onClick={() => onToggleFavorite(todo.id)}
                className={`p-2 rounded-lg transition-colors ${
                  todo.isFavorite ? 'text-amber-500 bg-amber-50' : 'text-slate-300 hover:text-amber-400'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={todo.isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
            <p className="text-slate-500">No tasks found. Time to relax or change your search?</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodosPage;
