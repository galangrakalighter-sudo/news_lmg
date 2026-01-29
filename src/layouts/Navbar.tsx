import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { fetcher } from '@/components/service/ap';
import { WPCategory } from '@/types/wp';

const Navbar = () => {
  const location = useLocation();
  const [currentDate, setCurrentDate] = useState('');

  // 1. Ambil Data Kategori Langsung dari WordPress
  // hide_empty=true agar kategori yang belum ada beritanya tidak muncul
  const { data: categories } = useSWR<WPCategory[]>('/categories?hide_empty=true&per_page=10', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 600000, // Cache 10 menit
  });

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    setCurrentDate(new Date().toLocaleDateString('id-ID', options));
  }, []);

  return (
    <header className="w-full bg-white z-50 relative">
      {/* TOP BAR */}
      <div className="bg-white py-4 border-b">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="hidden md:block">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
              Portal Berita Terpercaya
            </p>
            <p className="text-[11px] font-bold text-black mt-1">
              {currentDate}
            </p>
          </div>

          <Link to="/" className="flex flex-col items-center group">
            <h1 className="text-4xl font-black tracking-tighter text-black group-hover:text-[#c72727] transition-colors leading-none">
              LMG<span className="text-[#c72727]">NEWS</span>
            </h1>
            <span className="text-[8px] font-black tracking-[0.4em] uppercase text-gray-400 ml-1">
              Lighter Media Group
            </span>
          </Link>

          <div className="flex items-center space-x-4">
             {/* <Link to="/bookmarks" className="text-[11px] font-bold uppercase hover:text-[#c72727]">Simpan</Link>
             <Link to="/login" className="bg-black text-white px-3 py-1 text-[11px] font-bold uppercase hover:bg-[#c72727] transition">Login</Link> */}
          </div>
        </div>
      </div>

      {/* MAIN NAV (Dynamic Categories) */}
      <nav className="bg-black text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 flex justify-between items-center h-12">
          
          <div className="flex items-center h-full overflow-x-auto no-scrollbar">
            {/* Link Home Statis */}
            <Link 
              to="/" 
              className={`px-4 h-full flex items-center text-[11px] font-bold uppercase tracking-tight transition ${
                location.pathname === '/' ? 'bg-[#c72727]' : 'hover:bg-gray-800'
              }`}
            >
              Home
            </Link>

            {/* Link Kategori Dinamis dari WordPress */}
            {categories ? (
              categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className={`px-4 h-full flex items-center text-[11px] font-bold uppercase tracking-tight transition whitespace-nowrap ${
                    location.pathname === `/category/${cat.slug}` 
                    ? 'bg-[#c72727]' 
                    : 'hover:bg-gray-800 text-gray-300 hover:text-white'
                  }`}
                >
                  {cat.name}
                </Link>
              ))
            ) : (
              // Skeleton Loading saat data sedang diambil
              [1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="px-4 h-4 w-16 bg-gray-800 animate-pulse mx-2 rounded" />
              ))
            )}
          </div>

          <button className="h-full px-4 bg-gray-900 hover:bg-[#c72727] transition border-l border-gray-800">
            <span className="text-sm">🔍</span>
          </button>
        </div>
      </nav>

      {/* SUB-NAV (Running Text) */}
      <div className="bg-[#f0f0f0] py-1.5 border-b border-gray-200 hidden sm:block">
        <div className="container mx-auto px-4 flex items-center">
          {/* <span className="text-[9px] font-black bg-gray-800 text-white px-2 py-0.5 uppercase mr-3">Trending</span>
          <div className="text-[11px] font-medium text-gray-600 truncate italic">
            Menampilkan kategori berita terkini langsung dari server WordPress...
          </div> */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;