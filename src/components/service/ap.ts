const BASE_URL = 'https://berita.lightermediagroup.com/cms23421321/wp-json/wp/v2';

/**
 * Fetcher function untuk SWR
 * Otomatis menambahkan _embed ke setiap request
 */
export const fetcher = async (endpoint: string) => {
  // Cek apakah endpoint sudah memiliki query string
  const hasQuery = endpoint.includes('?');
  const url = `${BASE_URL}${endpoint}${hasQuery ? '&' : '?'}_embed`;

  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Gagal mengambil data: ${response.statusText}`);
  }

  return response.json();
};

/**
 * Helper untuk membangun endpoint kategori
 */
export const categoryPostsEndpoint = (categoryId: number, perPage: number = 10) => {
  return `/posts?categories=${categoryId}&per_page=${perPage}`;
};