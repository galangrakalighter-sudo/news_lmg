import { WPPost } from '@/types/wp';
import { Link } from 'react-router-dom';

interface NewsCardProps {
  news: WPPost;
}

export const NewsCard = ({ news }: NewsCardProps) => {
  // 1. Ambil URL Gambar dari _embedded (Featured Media)
  const imageUrl = news._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://via.placeholder.com/400x250';
  
  // 2. Ambil Nama Kategori dari _embedded (wp:term)
  const category = news._embedded?.['wp:term']?.[0]?.[0];
  const categoryName = category?.name || 'Uncategorized';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full border border-gray-100">
      <div className="relative">
        {/* Gunakan gambar dari WordPress */}
        <img 
          src={imageUrl} 
          alt={news.title.rendered} 
          className="w-full h-52 object-cover" 
        />
        
        <div className="absolute top-2 right-2 bg-white/80 p-1 rounded-sm shadow-sm cursor-pointer hover:bg-white">
          <span className="text-[#c72727]">🔖</span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        {/* Judul Berita dengan dangerouslySetInnerHTML untuk menangani karakter HTML */}
        <h3 className="text-lg font-bold leading-snug mb-3 hover:text-[#c72727] transition">
          <Link 
            to={`/news/${news.id}`}
            dangerouslySetInnerHTML={{ __html: `${news.title.rendered.toUpperCase()}` }}
          />
        </h3>
        
        {/* Ringkasan Berita */}
        <div 
          className="text-gray-500 text-sm line-clamp-3 mb-4"
          dangerouslySetInnerHTML={{ __html: news.excerpt.rendered }}
        />
      </div>
    </div>
  );
};