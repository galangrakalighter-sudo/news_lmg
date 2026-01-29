import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#333333] text-white py-12 mt-auto">
      <div className="container mx-auto px-4">
        {/* Top Section: 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-10">
          
          {/* Column 1: Logo & About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-white p-1 rounded-full">
                <span className="text-black text-xl">🌐</span>
              </div>
              <span className="text-2xl font-bold tracking-tighter">
                News<span className="text-[#c72727]">Grid</span>
              </span>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed text-justify">
              The collection point of world news. A one stop shop. We bring to you 
              the current happenings around the world from esteemed writers. 
              Make sure to read up and keep up with us through this platform 
              that we bring to you. NewsGrid
            </p>
            {/* Social Icons Placeholder */}
            <div className="flex gap-4 pt-2">
              <span className="text-gray-400 hover:text-white cursor-pointer">f</span>
              <span className="text-gray-400 hover:text-white cursor-pointer">y</span>
              <span className="text-gray-400 hover:text-white cursor-pointer">i</span>
              <span className="text-gray-400 hover:text-white cursor-pointer">l</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/categories" className="hover:text-white transition">Categories</Link></li>
              <li><Link to="/bookmarks" className="hover:text-white transition">Bookmarks</Link></li>
              <li className="hover:text-white cursor-pointer">Trending</li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="text-lg font-bold mb-6">Categories</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/category/health" className="hover:text-white transition">Health</Link></li>
              <li><Link to="/category/education" className="hover:text-white transition">Education</Link></li>
              <li><Link to="/category/technology" className="hover:text-white transition">Technology</Link></li>
              <li><Link to="/categories" className="hover:text-white transition">More +</Link></li>
            </ul>
          </div>

          {/* Column 4: Join Us */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold mb-6">Join Us</h3>
            <p className="text-sm text-gray-300">
              Share the story in your own words with the world. To Inspire with 
              your writing make NewsGrid your platform to help bring the stories 
              of the globe to all people.
            </p>
            <button className="bg-[#ff9800] hover:bg-orange-600 text-white font-bold py-2 px-8 rounded text-sm transition shadow-lg">
              Sign Up
            </button>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="border-t border-gray-600 pt-6">
          <p className="text-center text-xs text-gray-400">
            All Rights Reserved by © NewsGrid 2026
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;