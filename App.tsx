import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ArticleDetail } from './pages/ArticleDetail';
import { api } from './services/api';
import { Article } from './types';

// Simple Router State to avoid external dependency complexity in this demo
type View = 'home' | 'article';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [currentArticleId, setCurrentArticleId] = useState<number | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await api.getArticles();
        setArticles(data);
      } catch (error) {
        console.error("Failed to fetch news", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const handleNavigateHome = () => {
    setView('home');
    setCurrentArticleId(null);
    window.scrollTo(0, 0);
  };

  const handleArticleClick = (id: number) => {
    setCurrentArticleId(id);
    setView('article');
  };

  const getCurrentArticle = () => articles.find(a => a.id === currentArticleId);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink font-sans selection:bg-accent selection:text-white">
      <Header onNavigateHome={handleNavigateHome} />
      
      <main className="flex-grow">
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          </div>
        ) : (
          <>
            {view === 'home' && (
              <Home articles={articles} onArticleClick={handleArticleClick} />
            )}
            
            {view === 'article' && currentArticleId && getCurrentArticle() && (
              <ArticleDetail 
                article={getCurrentArticle()!} 
                onBack={handleNavigateHome} 
              />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;