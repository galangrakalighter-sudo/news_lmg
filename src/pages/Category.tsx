import useSWR from 'swr';
import MainLayout from '@/layouts/MainLayout';
import { fetcher } from '@/components/service/ap';
import { WPCategory, WPPost } from '@/types/wp';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }: { category: WPCategory }) => {
  const { data: latestPosts } = useSWR<WPPost[]>(
    `/posts?categories=${category.id}&per_page=1`,
    fetcher,
    { 
      revalidateOnFocus: false, 
      dedupingInterval: 600000 
    }
  );

  const imageUrl = latestPosts?.[0]?._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  
  if (!imageUrl) {
    return (
      <div className="h-80 bg-gray-900 border-2 border-gray-800 animate-pulse flex items-center justify-center">
        <span className="text-gray-700 font-black text-xs tracking-widest uppercase">Loading Visual...</span>
      </div>
    );
  }

  return (
    <Link 
      to={`/category/${category.slug}`}
      className="group relative h-80 overflow-hidden bg-black border-2 border-gray-900 hover:border-[#c72727] transition-all duration-300 shadow-xl"
    >
      <img 
        src={imageUrl} 
        alt={category.name} 
        className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500" 
      />
      <div className="relative z-10 flex flex-col justify-end h-full p-8 text-white bg-gradient-to-t from-black via-transparent to-transparent">
        <div className="mb-2">
          <span className="bg-[#c72727] text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
            {category.count} Articles
          </span>
        </div>
        <h3 className="text-3xl font-black uppercase tracking-tighter leading-none group-hover:text-[#c72727] transition-colors">
          {category.name}
        </h3>
        <div className="mt-4 text-xs font-bold uppercase tracking-widest border-b-2 border-[#c72727] w-fit">
          View Category →
        </div>
      </div>
    </Link>
  );
};

const CategoryPage = () => {
  const { data: categories } = useSWR<WPCategory[]>('/categories?hide_empty=true', fetcher, {
    keepPreviousData: true,
  });

  return (
    <MainLayout>
      {/* 1. TOP SUPER LEADERBOARD AD */}
      <div className="bg-gray-100 py-4 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="w-full max-w-[970px] h-[90px] md:h-[250px] bg-gray-200 mx-auto flex items-center justify-center border border-gray-300 relative">
            <span className="absolute top-0 left-0 bg-gray-400 text-[9px] text-white px-1 uppercase font-bold">Advertisement</span>
            <span className="text-gray-400 font-bold italic text-sm md:text-lg text-center px-4">
              Super Leaderboard Ad 970x250
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN WRAPPER FOR SKIN ADS AND CONTENT */}
      <div className="relative container mx-auto px-4 flex justify-center pb-20">
        
        {/* LEFT SKIN AD (Sticky) */}
        <aside className="hidden xl:block absolute -left-44 top-0 h-full">
           <div className="sticky top-24 w-[160px] h-[600px] bg-gray-100 border border-gray-200 flex flex-col items-center justify-center mb-10 overflow-hidden">
             <span className="text-[9px] text-gray-400 font-bold mb-2 uppercase">Advertisement</span>
             <div className="flex-1 w-full bg-gray-200 flex items-center justify-center border-t border-gray-300">
                <span className="text-gray-400 [writing-mode:vertical-lr] font-black tracking-[0.2em]">SKIN AD LEFT</span>
             </div>
           </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="w-full max-w-[1100px] py-12">
          <div className="mb-12">
            <h1 className="text-5xl font-black uppercase border-l-8 border-[#c72727] pl-6 tracking-tighter">
              Browse By <br /> <span className="text-[#c72727]">Category</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories ? (
              categories.map((cat) => (
                <CategoryCard key={cat.id} category={cat} />
              ))
            ) : (
              [1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-80 bg-gray-900 animate-pulse border-2 border-gray-800" />
              ))
            )}
          </div>
        </main>

        {/* RIGHT SKIN AD (Sticky) */}
        <aside className="hidden xl:block absolute -right-44 top-0 h-full">
           <div className="sticky top-24 w-[160px] h-[600px] bg-gray-100 border border-gray-200 flex flex-col items-center justify-center mb-10 overflow-hidden">
             <span className="text-[9px] text-gray-400 font-bold mb-2 uppercase">Advertisement</span>
             <div className="flex-1 w-full bg-gray-200 flex items-center justify-center border-t border-gray-300">
                <span className="text-gray-400 [writing-mode:vertical-lr] font-black tracking-[0.2em]">SKIN AD RIGHT</span>
             </div>
           </div>
        </aside>

      </div>
    </MainLayout>
  );
};

export default CategoryPage;