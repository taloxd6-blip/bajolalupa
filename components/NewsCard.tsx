import React from 'react';
import { Article } from '../types';

interface NewsCardProps {
  article: Article;
  onClick: (id: number) => void;
  variant?: 'standard' | 'compact' | 'featured';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, onClick, variant = 'standard' }) => {
  
  if (variant === 'compact') {
    return (
      <div 
        className="group cursor-pointer flex gap-4 items-start border-b border-gray-200 py-4 last:border-0"
        onClick={() => onClick(article.id)}
      >
        <div className="w-1/3 aspect-[4/3] overflow-hidden bg-gray-200">
           <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <div className="w-2/3">
          <span className="text-accent font-sans font-bold text-xs uppercase tracking-wider mb-1 block">
            {article.category}
          </span>
          <h3 className="font-serif font-bold text-base leading-tight group-hover:text-accent transition-colors">
            {article.title}
          </h3>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="group cursor-pointer flex flex-col h-full border-b md:border-b-0 border-gray-200 pb-6 md:pb-0"
      onClick={() => onClick(article.id)}
    >
      <div className="relative overflow-hidden mb-4 aspect-[3/2]">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 bg-ink text-white text-xs font-sans font-bold px-2 py-1 uppercase">
          {article.category}
        </div>
      </div>
      
      <div className="flex flex-col flex-grow">
        <h3 className="font-serif font-bold text-xl md:text-2xl mb-2 leading-tight group-hover:text-accent transition-colors">
          {article.title}
        </h3>
        <p className="font-body text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
          {article.subtitle}
        </p>
        <div className="text-xs text-gray-400 font-sans border-t border-gray-200 pt-2 mt-auto">
          Por <span className="text-black font-bold uppercase">{article.author.name}</span>
        </div>
      </div>
    </div>
  );
};