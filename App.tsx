
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import TodosPage from './pages/TodosPage';
import PostsPage from './pages/PostsPage';
import PostDetailPage from './pages/PostDetailPage';
import Navbar from './components/Navbar';
import { Todo, Post } from './types';
import { fetchTodos, fetchPosts } from './services/api';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load favorites from local storage
  const getFavorites = (key: string): number[] => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  };

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [fetchedTodos, fetchedPosts] = await Promise.all([
          fetchTodos(),
          fetchPosts()
        ]);

        const favTodos = getFavorites('fav_todos');
        const favPosts = getFavorites('fav_posts');

        setTodos(fetchedTodos.slice(0, 50).map(t => ({
          ...t,
          isFavorite: favTodos.includes(t.id)
        })));
        
        setPosts(fetchedPosts.slice(0, 30).map(p => ({
          ...p,
          isFavorite: favPosts.includes(p.id)
        })));
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Handlers to update global state (simulating API updates)
  const toggleTodoCompletion = (id: number) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const toggleTodoFavorite = (id: number) => {
    setTodos(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, isFavorite: !t.isFavorite } : t);
      const favs = updated.filter(t => t.isFavorite).map(t => t.id);
      localStorage.setItem('fav_todos', JSON.stringify(favs));
      return updated;
    });
  };

  const togglePostFavorite = (id: number) => {
    setPosts(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p);
      const favs = updated.filter(p => p.isFavorite).map(p => p.id);
      localStorage.setItem('fav_posts', JSON.stringify(favs));
      return updated;
    });
  };

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      userId: 1,
      id: Date.now(),
      title,
      completed: false,
      isFavorite: false
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const addPost = (title: string, body: string) => {
    const newPost: Post = {
      userId: 1,
      id: Date.now(),
      title,
      body,
      isFavorite: false
    };
    setPosts(prev => [newPost, ...prev]);
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/todos" 
              element={
                <TodosPage 
                  todos={todos} 
                  onToggleComplete={toggleTodoCompletion} 
                  onToggleFavorite={toggleTodoFavorite}
                  onAddTodo={addTodo}
                  isLoading={isLoading}
                />
              } 
            />
            <Route 
              path="/posts" 
              element={
                <PostsPage 
                  posts={posts} 
                  onToggleFavorite={togglePostFavorite}
                  onAddPost={addPost}
                  isLoading={isLoading}
                />
              } 
            />
            <Route 
              path="/posts/:id" 
              element={
                <PostDetailPage 
                  posts={posts} 
                  onToggleFavorite={togglePostFavorite}
                />
              } 
            />
          </Routes>
        </main>
        <footer className="bg-white border-t py-6 text-center text-slate-500 text-sm">
          All reserved arpa 2026
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
