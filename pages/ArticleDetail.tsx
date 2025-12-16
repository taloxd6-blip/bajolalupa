import React, { useEffect } from 'react';
import { Article } from '../types';
import { ArrowLeft, Share2, Printer, Facebook, Twitter, Linkedin } from 'lucide-react';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
}

export const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, onBack }) => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [article.id]);

  const handleShare = (platform: 'facebook' | 'twitter' | 'linkedin') => {
    // In a real application, this would use the actual article URL.
    const shareUrl = `${window.location.origin}/article/${article.id}`;
    const text = `Lee "${article.title}" en Bajo la Lupa`;

    let url = '';
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(article.title)}`;
        break;
    }
    
    window.open(url, '_blank', 'width=600,height=400,noopener,noreferrer');
  };

  return (
    <div className="container mx-auto px-4 animate-fade-in max-w-4xl">
      
      {/* Breadcrumb / Back */}
      <button 
        onClick={onBack} 
        className="mb-8 flex items-center gap-2 text-sm font-sans font-bold uppercase tracking-widest text-gray-500 hover:text-accent transition-colors"
      >
        <ArrowLeft size={16} /> Volver a la portada
      </button>

      {/* Article Header */}
      <header className="mb-8 text-center">
        <span className="inline-block bg-accent text-white font-sans font-bold text-xs px-2 py-1 uppercase tracking-widest mb-4">
          {article.category}
        </span>
        <h1 className="font-serif font-black text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 text-ink">
          {article.title}
        </h1>
        <p className="font-body text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto italic">
          {article.subtitle}
        </p>
      </header>

      {/* Meta & Tools */}
      <div className="flex justify-between items-center border-t border-b border-gray-200 py-4 mb-8">
        <div className="flex items-center gap-3">
          <img src={article.author.avatarUrl} alt={article.author.name} className="w-10 h-10 rounded-full grayscale" />
          <div className="text-xs font-sans">
            <p className="font-bold uppercase text-black">{article.author.name}</p>
            <p className="text-gray-500">{article.author.role} &bull; {new Date(article.publishedAt).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex gap-4 text-gray-500 items-center">
          <div className="flex gap-3 border-r border-gray-300 pr-4 mr-2">
            <button 
              onClick={() => handleShare('facebook')} 
              className="hover:text-[#1877F2] transition-colors"
              title="Compartir en Facebook"
            >
              <Facebook size={20} />
            </button>
            <button 
              onClick={() => handleShare('twitter')} 
              className="hover:text-[#1DA1F2] transition-colors"
              title="Compartir en Twitter"
            >
              <Twitter size={20} />
            </button>
            <button 
              onClick={() => handleShare('linkedin')} 
              className="hover:text-[#0A66C2] transition-colors"
              title="Compartir en LinkedIn"
            >
              <Linkedin size={20} />
            </button>
          </div>
          <Share2 size={20} className="cursor-pointer hover:text-black" />
          <Printer size={20} className="cursor-pointer hover:text-black" onClick={() => window.print()} />
        </div>
      </div>

      {/* Main Image */}
      <figure className="mb-10">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-auto object-cover max-h-[600px]"
        />
        <figcaption className="text-xs text-gray-500 font-sans mt-2 text-right">
          Fotografía: Agencias internacionales
        </figcaption>
      </figure>

      {/* Content */}
      <article className="font-body text-lg leading-loose text-gray-800 space-y-6 prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-bold prose-a:text-accent first-letter:float-left first-letter:text-7xl first-letter:pr-4 first-letter:font-serif first-letter:font-black">
        <div dangerouslySetInnerHTML={{ __html: article.content }} />
        
        <p className="italic text-gray-600 bg-gray-50 p-4 border-l-2 border-accent">
           Nota de redacción: La información contenida en este artículo está sujeta a cambios conforme se desarrollen los acontecimientos.
        </p>
        
        <p>
          Para entender el contexto completo, es necesario analizar los precedentes históricos. Los analistas coinciden en que las decisiones tomadas hoy tendrán repercusiones durante la próxima década.
        </p>
      </article>

      {/* Tags */}
      <div className="mt-12 pt-8 border-t border-black flex gap-2">
        <span className="font-sans font-bold text-sm mr-2">Temas:</span>
        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 cursor-pointer hover:bg-gray-200 uppercase">#{article.category}</span>
        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 cursor-pointer hover:bg-gray-200 uppercase">#Actualidad</span>
        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 cursor-pointer hover:bg-gray-200 uppercase">#Mundo</span>
      </div>

    </div>
  );
};