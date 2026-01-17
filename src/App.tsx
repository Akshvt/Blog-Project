import { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useBlogs, useBlog, useDeleteBlog } from './hooks/useBlogs';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import { CreateBlogForm } from './components/CreateBlogForm';
import { Button } from './components/ui/button';
import { Plus, BookOpen, Sun, Moon } from 'lucide-react';
import './index.css';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
    },
  },
});

// Theme hook with localStorage persistence
function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') return stored;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return { theme, toggleTheme };
}

function BlogApp() {
  const { theme, toggleTheme } = useTheme();
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);

  const { data: blogs, isLoading, isError, error } = useBlogs();
  const {
    data: selectedBlog,
    isLoading: blogLoading,
    isError: blogError,
    error: blogErrorData,
  } = useBlog(selectedBlogId);
  const deleteBlog = useDeleteBlog();

  const handleSelectBlog = (id: string) => {
    setSelectedBlogId(id);
    setMobileShowDetail(true);
  };

  const handleDeleteBlog = (id: string) => {
    if (selectedBlogId === id) {
      setSelectedBlogId(null);
    }
    deleteBlog.mutate(id);
  };

  const handleBackToList = () => {
    setMobileShowDetail(false);
  };

  return (
    <div className="min-h-screen premium-bg">
      {/* Header */}
      <header className="header-premium sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl btn-premium flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">CA Monk Blog</h1>
              <p className="text-xs text-calm hidden sm:block">
                Finance, Career & Tech Insights
              </p>
            </div>
          </div>
          <Button onClick={() => setShowCreateForm(true)} className="gap-2 btn-premium border-0">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Blog</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="ml-2 glass"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </Button>
        </div>
      </header>

      {/* Main Content - Two Panel Layout */}
      <main className="max-w-7xl mx-auto">
        <div className="flex h-[calc(100vh-73px)]">
          {/* Left Panel - Blog List */}
          <aside
            className={`w-full lg:w-[400px] border-r border-border/50 glass flex-shrink-0 overflow-hidden ${mobileShowDetail ? 'hidden lg:block' : 'block'
              }`}
          >
            <div className="p-4 border-b border-border/50">
              <h2 className="font-semibold text-foreground tracking-tight">All Posts</h2>
              <p className="text-sm text-calm">
                {blogs?.length || 0} articles
              </p>
            </div>
            <BlogList
              blogs={blogs}
              isLoading={isLoading}
              isError={isError}
              error={error}
              selectedBlogId={selectedBlogId}
              onSelectBlog={handleSelectBlog}
              onDeleteBlog={handleDeleteBlog}
            />
          </aside>

          {/* Right Panel - Blog Detail */}
          <section
            className={`flex-1 bg-white dark:bg-slate-900 overflow-hidden ${mobileShowDetail ? 'block' : 'hidden lg:block'
              }`}
          >
            <BlogDetail
              blog={selectedBlog}
              isLoading={blogLoading}
              isError={blogError}
              error={blogErrorData}
              onBack={handleBackToList}
              showBackButton={mobileShowDetail}
            />
          </section>
        </div>
      </main>

      {/* Create Blog Modal */}
      {showCreateForm && (
        <CreateBlogForm
          onClose={() => setShowCreateForm(false)}
          onSuccess={() => {
            // Blog created successfully
          }}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BlogApp />
    </QueryClientProvider>
  );
}

export default App;
