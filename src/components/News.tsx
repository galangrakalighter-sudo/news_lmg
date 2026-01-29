const Newsletter = () => {
  return (
    <div className="bg-blue-50 rounded-2xl p-8 text-center my-12">
      <h3 className="text-2xl font-bold text-gray-900">Jangan Ketinggalan Berita!</h3>
      <p className="text-gray-600 mb-6">Dapatkan ringkasan berita harian langsung di email Anda.</p>
      <div className="flex max-w-md mx-auto gap-2">
        <input 
          type="email" 
          placeholder="Masukkan email anda" 
          className="flex-grow px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">Daftar</button>
      </div>
    </div>
  );
};

export default Newsletter;