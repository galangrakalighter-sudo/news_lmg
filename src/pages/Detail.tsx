import { useParams } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import useSWR from 'swr';
import { fetcher } from '@/components/service/ap';
import { WPPost } from '@/types/wp';

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();

  // 1. Fetch Data Artikel Utama
  const { data: news, error } = useSWR<WPPost>(id ? `/posts/${id}?_embed` : null, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000,
  });

  // 2. Fetch Data Terpopuler Global (Untuk Sidebar Kanan)
  const { data: globalPopular } = useSWR<WPPost[]>('/posts?per_page=5&_embed', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 600000,
  });

  if (!news && !error) {
    return (
      <MainLayout>
        <div className="py-20 text-center font-black animate-pulse uppercase tracking-widest text-gray-400">
          Loading Article...
        </div>
      </MainLayout>
    );
  }

  if (error || !news) {
    return (
      <MainLayout>
        <div className="py-20 text-center text-red-600 font-bold">
          Gagal memuat berita. Silakan coba lagi nanti.
        </div>
      </MainLayout>
    );
  }

  const imageUrl = news._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const author = news._embedded?.author?.[0]?.name || 'Admin';

  return (
    <MainLayout>
      {/* 1. TOP SUPER LEADERBOARD AD */}
      <div className="bg-gray-100 py-4 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="w-full max-w-[970px] h-[90px] md:h-[250px] bg-gray-200 mx-auto flex items-center justify-center border border-gray-300 relative">
            <span className="absolute top-0 left-0 bg-gray-400 text-[9px] text-white px-1 uppercase font-bold">Advertisement</span>
            <span className="text-gray-400 font-bold italic text-center px-4">Super Leaderboard Ad 970x250</span>
          </div>
        </div>
      </div>

      {/* 2. WRAPPER UTAMA UNTUK SKIN ADS & CONTENT */}
      <div className="relative container mx-auto px-4 flex justify-center pb-20">
        
        {/* LEFT SKIN AD (Sticky) */}
        <aside className="hidden xl:block absolute -left-44 top-0 h-full">
           <div className="sticky top-24 w-[160px] h-[600px] bg-gray-50 border border-gray-200 flex items-center justify-center mb-10">
             <span className="text-gray-400 [writing-mode:vertical-lr] font-black tracking-widest uppercase text-[10px]">Skin Ad Left</span>
           </div>
        </aside>

        {/* MAIN CONTENT AREA (Split into Article & Sidebar) */}
        <main className="w-full max-w-[1100px] py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* KOLOM KIRI: ARTIKEL UTAMA */}
            <div className="lg:w-2/3">
              <article>
                <h1 
                  className="text-3xl md:text-5xl font-black text-black uppercase tracking-tighter mb-6 leading-tight"
                  dangerouslySetInnerHTML={{ __html: news.title.rendered }} 
                />

                <div className="flex items-center gap-4 mb-8 border-y border-gray-100 py-4">
                  <div className="w-10 h-10 rounded-full bg-[#c72727] text-white flex items-center justify-center font-bold">
                    {author.charAt(0)}
                  </div>
                  <div className="text-xs uppercase tracking-widest font-bold text-gray-500">
                    <p className="text-black">By {author}</p>
                    <p>{new Date(news.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>

                {imageUrl && (
                  <div className="mb-10">
                    <img 
                      src={imageUrl} 
                      className="w-full h-auto object-cover rounded-sm shadow-xl" 
                      alt={news.title.rendered} 
                    />
                    <p className="text-[10px] text-gray-400 mt-2 italic text-right">Foto: LMG News Network</p>
                  </div>
                )}

                <div 
                  className="prose prose-lg max-w-none text-gray-800 leading-relaxed text-justify 
                             prose-headings:uppercase prose-headings:font-black 
                             prose-a:text-[#c72727] selection:bg-[#c72727] selection:text-white"
                  dangerouslySetInnerHTML={{ __html: news.content.rendered }} 
                />
              </article>

              {/* RECTANGLE AD AFTER CONTENT */}
              <div className="my-12 w-full h-[150px] bg-gray-50 border-dashed border-2 border-gray-200 flex items-center justify-center">
                 <span className="text-gray-300 font-bold uppercase tracking-widest text-xs text-center px-4">In-Article Banner 728x90</span>
              </div>
            </div>

            {/* KOLOM KANAN: SIDEBAR (Gaya Antara) */}
            <div className="lg:w-1/3">
              <div className="sticky top-24">
                {/* 300x250 Ad */}
                <div className="mb-8 w-full h-[250px] bg-gray-50 border border-gray-200 flex items-center justify-center relative">
                  <span className="absolute top-0 left-0 text-[8px] bg-gray-400 text-white px-1">AD</span>
                  <span className="text-gray-400 font-bold text-xs uppercase">Sidebar Ad 300x250</span>
                </div>

                {/* Terpopuler Global */}
                <div className="border border-gray-200 p-4 bg-white">
                  <h3 className="text-[#c72727] font-black border-b-2 border-[#c72727] mb-4 pb-1 uppercase text-sm italic">
                    Terpopuler Global
                  </h3>
                  <div className="space-y-4">
                    {globalPopular ? (
                      globalPopular.map((post, index) => (
                        <div key={post.id} className="flex gap-3 border-b border-gray-100 pb-3 group cursor-pointer">
                          <span className="text-2xl font-black text-gray-200 group-hover:text-[#c72727]">0{index + 1}</span>
                          <h4 className="text-[11px] font-bold leading-tight group-hover:text-[#c72727] transition-colors line-clamp-2 uppercase">
                            <a href={`/news/${post.id}`}>{post.title.rendered}</a>
                          </h4>
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-300 text-[10px] animate-pulse uppercase">Memuat Populer...</div>
                    )}
                  </div>
                </div>

                    <img src="" alt="" />
                {/* Newsletter Box */}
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

        {/* RIGHT SKIN AD (Sticky) */}
        <aside className="hidden xl:block absolute -right-44 top-0 h-full">
           <div className="sticky top-24 w-[160px] h-[600px] bg-gray-50 border border-gray-200 flex items-center justify-center mb-10">
             <span className="text-gray-400 [writing-mode:vertical-lr] font-black tracking-widest uppercase text-[10px]">Skin Ad Right</span>
           </div>
        </aside>
      </div>
    </MainLayout>
  );
};

export default DetailPage;