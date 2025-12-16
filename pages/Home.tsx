import React, { useEffect, useState } from 'react';
import { Article } from '../types';
import { NewsCard } from '../components/NewsCard';
import { api } from '../services/api';
import { Radio } from 'lucide-react';

interface HomeProps {
  articles: Article[];
  onArticleClick: (id: number) => void;
}

export const Home: React.FC<HomeProps> = ({ articles, onArticleClick }) => {
  const [headlines, setHeadlines] = useState<string[]>([]);
  const heroArticle = articles.find(a => a.isHero) || articles[0];
  const sidebarArticles = articles.slice(1, 4);
  const bottomArticles = articles.slice(4);

  useEffect(() => {
    // Fetch AI Automated Briefing
    const fetchBriefing = async () => {
      const data = await api.getDailyBriefing();
      setHeadlines(data);
    };
    fetchBriefing();
  }, []);

  return (
    <div className="container mx-auto px-4 animate-fade-in">
      
      {/* AI World News Ticker */}
      <div className="bg-ink text-white py-2 px-4 mb-8 flex flex-col md:flex-row items-start md:items-center gap-4 border-b-4 border-accent">
        <div className="flex items-center gap-2 text-accent font-sans font-black uppercase tracking-widest text-sm whitespace-nowrap">
          <Radio size={16} className="animate-pulse" />
          Cable Mundial IA
        </div>
        <div className="font-mono text-xs md:text-sm text-gray-300 overflow-hidden w-full">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            {headlines.length > 0 ? headlines.map((headline, idx) => (
              <span key={idx} className="flex items-center">
                <span className="text-accent mr-2">●</span> {headline}
              </span>
            )) : (
              <span className="opacity-50">Cargando reporte global automatizado...</span>
            )}
          </div>
        </div>
      </div>

      {/* Top Section: Hero + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 border-b-2 border-black pb-12">
        
        {/* Main Hero Story (8 columns) */}
        <div className="lg:col-span-8 cursor-pointer group" onClick={() => onArticleClick(heroArticle.id)}>
          <div className="relative aspect-[16/9] w-full overflow-hidden mb-6">
            <img 
              src={heroArticle.imageUrl} 
              alt={heroArticle.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col items-center text-center px-4 md:px-12">
             <span className="text-accent font-sans font-bold uppercase tracking-widest text-sm mb-3">
              {heroArticle.category}
            </span>
            <h2 className="font-serif font-black text-3xl md:text-5xl lg:text-6xl leading-tight mb-4 group-hover:text-gray-700 transition-colors">
              {heroArticle.title}
            </h2>
            <p className="font-body text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl">
              {heroArticle.subtitle}
            </p>
            <div className="mt-4 text-sm font-sans text-gray-500">
               Escrito por <span className="text-black font-bold">{heroArticle.author.name}</span> &bull; {new Date(heroArticle.publishedAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Sidebar / "Column" (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6 border-l-0 lg:border-l border-gray-200 lg:pl-8">
          <div className="font-sans font-bold text-sm uppercase tracking-widest border-b-2 border-accent pb-1 mb-2">
            Lo Más Leído
          </div>
          {sidebarArticles.map(article => (
            <NewsCard 
              key={article.id} 
              article={article} 
              onClick={onArticleClick} 
              variant="compact"
            />
          ))}
          
          {/* Ad Placeholder */}
          <div className="mt-auto bg-gray-100 border border-gray-300 h-64 flex items-center justify-center">
            <span className="text-gray-400 font-sans text-xs uppercase tracking-widest">Publicidad</span>
          </div>
        </div>

      </div>

      {/* Secondary Grid */}
      <div className="mb-8">
        <h3 className="font-serif font-bold text-3xl mb-6 pl-4 border-l-4 border-accent">
          Más Noticias
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bottomArticles.map(article => (
            <NewsCard 
              key={article.id} 
              article={article} 
              onClick={onArticleClick} 
            />
          ))}
          {/* Add duplicate mock data to fill grid if needed */}
          {bottomArticles.length < 3 && sidebarArticles.map(article => (
             <NewsCard 
              key={`dup-${article.id}`} 
              article={{...article, id: article.id + 100}} 
              onClick={onArticleClick} 
            />
          ))}
        </div>
      </div>

    </div>
  );
};