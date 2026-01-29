import { useParams } from 'react-router-dom';
import useSWR from 'swr';
import MainLayout from '@/layouts/MainLayout';
import Hero from '@/components/Hero';
import { NewsCard } from '@/components/NewsCard';
import { fetcher } from '@/components/service/ap'; 
import { WPPost, WPCategory } from '@/types/wp';

const CategoryDetail = () => {
  const { categoryName } = useParams<{ categoryName: string }>();

  // 1. Ambil ID Kategori berdasarkan slug dari URL
  const { data: categories, error: catError } = useSWR<WPCategory[]>(
    categoryName ? `/categories?slug=${categoryName.toLowerCase()}` : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  const categoryId = categories?.[0]?.id;
  const officialName = categories?.[0]?.name;

  // 2. FETCH DATA UTAMA: Berita sesuai kategori yang dipilih (Gunakan _embed agar gambar muncul)
  const { data: categoryPosts, isLoading: postLoading } = useSWR<WPPost[]>(
    categoryId ? `/posts?categories=${categoryId}&per_page=12&_embed` : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  // 3. FETCH DATA POPULER GLOBAL: Mencakup semua kategori (Gunakan _embed)
  const { data: globalPosts } = useSWR<WPPost[]>(
    '/posts?per_page=5&_embed', 
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );

  // Loading Global (Jika kategori belum ditemukan)
  if (!categories && !catError) {
    return (
      <MainLayout>
        <div className="py-20 text-center font-black animate-pulse text-[#c72727]">
          MENCARI KANAL {categoryName?.toUpperCase()}...
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* SUPER LEADERBOARD AD */}
      <div className="bg-gray-100 py-4 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="w-full max-w-[970px] h-[90px] md:h-[200px] bg-gray-200 mx-auto flex items-center justify-center border border-gray-300 relative">
             <span className="absolute top-0 left-0 bg-gray-400 text-white text-[8px] px-1 font-bold uppercase">Advertisement</span>
             <span className="text-gray-400 font-bold italic">Super Leaderboard 970x200</span>
          </div>
        </div>
      </div>

      <div className="relative container mx-auto px-4 flex justify-center pb-20">
        
        {/* SKIN AD LEFT */}
        <aside className="hidden xl:block absolute -left-44 top-0 h-full">
           <div className="sticky top-24 w-[160px] h-[600px] bg-gray-50 border border-gray-200 flex items-center justify-center">
             <span className="text-gray-400 [writing-mode:vertical-lr] font-black uppercase text-[10px] tracking-widest">Skin Ad Left</span>
           </div>
        </aside>

        <main className="w-full max-w-[1100px] py-6">
          
          {/* CATEGORY HEADER */}
          <div className="mb-8 border-l-[10px] border-[#c72727] pl-6 py-2 bg-white shadow-sm">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              {officialName || "Kategori"}
            </h1>
            <p className="text-[#c72727] font-bold text-[10px] uppercase tracking-[0.2em] mt-1">
              Menampilkan Berita Terbaru di Kanal {officialName}
            </p>
          </div>

          {/* TOP SECTION: Headline (Kategori) & Terpopuler (Global) */}
          <div className="flex flex-col lg:flex-row gap-6 mb-12">
            {/* Berita Utama Kategori (Index 0 dari categoryPosts) */}
            <div className="lg:w-2/3">
              {categoryPosts && categoryPosts.length > 0 ? (
                <Hero post={categoryPosts[0]} />
              ) : (
                <div className="h-96 bg-gray-100 animate-pulse border border-gray-200 flex items-center justify-center text-gray-400 font-bold uppercase text-xs">
                  {postLoading ? "Memuat Berita Utama..." : "Tidak Ada Berita di Kanal Ini"}
                </div>
              )}
            </div>

            {/* Sidebar Terpopuler GLOBAL (Selalu Muncul) */}
            <div className="lg:w-1/3 border border-gray-200 p-4 bg-white">
              <h3 className="text-[#c72727] font-black border-b-2 border-[#c72727] mb-4 pb-1 uppercase text-sm italic">
                Terpopuler Global
              </h3>
              <div className="space-y-4">
                {globalPosts ? (
                  globalPosts.map((post, index) => (
                    <div key={post.id} className="flex gap-3 border-b border-gray-100 pb-3 group cursor-pointer">
                      <span className="text-2xl font-black text-gray-200 group-hover:text-[#c72727] transition-colors">
                        0{index + 1}
                      </span>
                      <h4 className="text-[11px] font-bold leading-tight group-hover:text-[#c72727] transition-colors line-clamp-2 uppercase">
                        {post.title.rendered}
                      </h4>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-300 text-[10px] animate-pulse">Memuat Berita Populer...</div>
                )}
              </div>
            </div>
          </div>

          {/* MIDDLE SECTION: Grid (Kategori) & Sidebar Ads */}
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              <div className="border-b-2 border-black mb-6">
                <h2 className="bg-black text-white px-3 py-1 text-[10px] font-bold uppercase tracking-tighter inline-block">
                  Arsip Berita: {officialName}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Menampilkan sisa berita kategori (Mulai index 1) */}
                {categoryPosts && categoryPosts.length > 1 ? (
                  categoryPosts.slice(1).map((post) => (
                    <NewsCard key={post.id} news={post} />
                  ))
                ) : (
                   !postLoading && <div className="col-span-full py-20 text-center text-gray-400 font-bold uppercase border-2 border-dashed border-gray-100">Belum ada berita lainnya.</div>
                )}
              </div>
            </div>

            {/* SIDEBAR STICKY AD */}
            <div className="lg:w-1/3">
              <div className="sticky top-24">
                <div className="mb-8 w-full aspect-square bg-gray-50 border border-gray-200 flex items-center justify-center relative">
                  <span className="absolute top-0 left-0 text-[8px] bg-gray-400 text-white px-1">AD</span>
                  <span className="text-gray-400 font-bold text-xs uppercase">300x300 Banner</span>
                </div>

                <div className="bg-black p-6 text-white border-t-4 border-[#c72727]">
                  <h4 className="font-black text-lg mb-2 uppercase tracking-tighter">News Alert</h4>
                  <p className="text-[10px] opacity-70 mb-4 leading-relaxed">
                    Menyajikan informasi tercepat dan terpercaya langsung dari jaringan Lighter Media Group.
                  </p>
                  <button className="w-full bg-[#c72727] text-white py-2 text-[10px] font-bold uppercase hover:bg-white hover:text-black transition-colors">
                    Kontak Redaksi
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* SKIN AD RIGHT */}
        <aside className="hidden xl:block absolute -right-44 top-0 h-full">
           <div className="sticky top-24 w-[160px] h-[600px] bg-gray-50 border border-gray-200 flex items-center justify-center">
             <span className="text-gray-400 [writing-mode:vertical-lr] font-black uppercase text-[10px] tracking-widest">Skin Ad Right</span>
           </div>
        </aside>

      </div>
    </MainLayout>
  );
};

export default CategoryDetail;