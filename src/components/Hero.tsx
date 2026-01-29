// src/components/Hero.tsx
import { Link } from 'react-router-dom';
import { WPPost } from '@/types/wp';

interface HeroProps {
  post: WPPost;
}

const Hero = ({ post }: HeroProps) => {
  // TypeScript sekarang tahu persis di mana letak source_url
  const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://via.placeholder.com/1200x600';
  const categoryName = post._embedded?.['wp:term']?.[0]?.[0]?.name || 'News';

  return (
    <section className="relative h-[450px] bg-black text-white overflow-hidden">
      <img 
        src={imageUrl} 
        className="absolute inset-0 w-full h-full object-cover opacity-40" 
        alt={post._embedded?.['wp:featuredmedia']?.[0]?.alt_text || 'Hero'}
      />
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center max-w-4xl">
        <h1 
          className="text-3xl md:text-5xl font-bold leading-tight mb-4 uppercase tracking-tighter"
          dangerouslySetInnerHTML={{ __html: `${post.title.rendered}` }}
        />
        <div 
          className="text-gray-300 text-lg mb-6 line-clamp-2"
          dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
        />
        <Link 
          to={`/news/${post.id}`}
          className="bg-[#c72727] hover:bg-red-700 w-fit px-6 py-2 rounded text-sm font-bold transition uppercase"
        >
          Read More
        </Link>
      </div>
    </section>
  );
};

export default Hero;