import { useEffect, useState } from 'react';
import MainLayout from '@/layouts/MainLayout';
import Hero from '@/components/Hero';
import { NewsCard } from '@/components/NewsCard';
import { WPPost } from '@/types/wp';
import useSWR from 'swr';
import { fetcher } from '@/components/service/ap';

const HomePage = () => {
  // Ambil 20 berita agar semua slot (Hero, Terpopuler, Terbaru) terisi
  const { data: posts, error } = useSWR<WPPost[]>('/posts?per_page=20&_embed', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  });

  if (!posts && !error) {
    return (
      <MainLayout>
        <div className="py-20 text-center font-black animate-pulse uppercase tracking-widest text-gray-400">
          Loading Antara Style Portal...
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="py-20 text-center font-bold text-red-500">
          Gagal memuat berita. Periksa koneksi API WordPress Anda.
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* 1. TOP SUPER LEADERBOARD AD */}
      <div className="bg-gray-100 py-4 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="w-full max-w-[970px] h-[90px] md:h-[250px] bg-gray-200 mx-auto flex flex-col items-center justify-center border border-gray-300 relative">
            <span className="absolute top-0 left-0 bg-gray-400 text-[9px] text-white px-1 uppercase font-bold">Advertisement</span>
            <span className="text-gray-400 font-bold italic">Super Leaderboard Ad 970x250</span>
          </div>
        </div>
      </div>

      {/* 2. WRAPPER UTAMA UNTUK SKIN ADS & CONTENT */}
      <div className="relative container mx-auto px-4 flex justify-center pb-20">
        
        {/* LEFT SKIN AD (Sticky) */}
        <aside className="hidden xl:block absolute -left-44 top-0 h-full">
           <div className="sticky top-24 w-[160px] h-[600px] bg-gray-50 border border-gray-200 flex items-center justify-center mb-10">
             <span className="text-gray-400 [writing-mode:vertical-lr] font-black tracking-widest uppercase text-xs">Skin Ad Left</span>
           </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="w-full max-w-[1100px] py-6">
          
          {/* SECTION A: Headline & Terpopuler (Antara Style) */}
          <div className="flex flex-col lg:flex-row gap-6 mb-12">
            
            {/* Headline Utama (Index 0) */}
            <div className="lg:w-2/3">
              {posts && posts.length > 0 ? (
                <Hero post={posts[0]} />
              ) : (
                <div className="h-96 bg-gray-100 animate-pulse" />
              )}
            </div>

            {/* Terpopuler Sidebar (Index 1-5) */}
            <div className="lg:w-1/3 border border-gray-200 p-4 bg-white">
              <h3 className="text-[#c72727] font-black border-b-2 border-[#c72727] mb-4 pb-1 uppercase text-sm italic">
                Terpopuler
              </h3>
              <div className="space-y-4">
                {posts && posts.length > 1 ? (
                  posts.slice(1, 6).map((post, index) => (
                    <div key={post.id} className="flex gap-3 border-b border-gray-100 pb-3 group cursor-pointer">
                      <span className="text-2xl font-black text-gray-200 group-hover:text-[#c72727] transition-colors">
                        0{index + 1}
                      </span>
                      <h4 className="text-xs font-bold leading-tight group-hover:text-[#c72727] transition-colors line-clamp-2 uppercase">
                        {post.title.rendered}
                      </h4>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-xs">Belum ada data populer.</p>
                )}
              </div>
            </div>
          </div>

          {/* SECTION B: Berita Terbaru & Sidebar Ads */}
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Kolom Berita Terbaru (Mulai dari index 1 agar tidak kosong) */}
            <div className="lg:w-2/3">
              <div className="flex items-center justify-between border-b-2 border-black mb-6">
                <h2 className="bg-black text-white px-3 py-1 text-xs font-bold uppercase tracking-tighter">
                  Berita Terbaru
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts && posts.length > 1 ? (
                  posts.slice(1).map((post) => (
                    <NewsCard key={post.id} news={post} />
                  ))
                ) : (
                  <div className="col-span-full py-10 text-center text-gray-400 font-bold uppercase border-2 border-dashed border-gray-100">
                    Tidak ada berita tambahan.
                  </div>
                )}
              </div>

              {/* In-Feed Ad Banner */}
              <div className="mt-10 w-full h-[120px] bg-gray-50 border-dashed border-2 border-gray-200 flex items-center justify-center">
                <span className="text-gray-300 text-[10px] font-bold uppercase tracking-[0.3em]">Horizontal Banner Ad</span>
              </div>
            </div>

            {/* Sidebar Ad & Sticky Widget */}
            <div className="lg:w-1/3">
              <div className="sticky top-24">
                {/* Square Ad */}
                <div className="mb-8 w-full aspect-square bg-gray-100 border border-gray-200 flex items-center justify-center relative">
                  <span className="absolute top-0 left-0 text-[8px] bg-gray-400 text-white px-1 font-bold">ADS</span>
                  <span className="text-gray-400 font-bold text-sm uppercase">Medium Rectangle 300x300</span>
                </div>

                {/* Info Box (Optional) */}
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
             <span className="text-gray-400 [writing-mode:vertical-lr] font-black tracking-widest uppercase text-xs">Skin Ad Right</span>
           </div>
        </aside>

      </div>
    </MainLayout>
  );
};

export default HomePage;