import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Film, Menu, X } from 'lucide-react';

const links = [
  { name: 'Beranda', href: '#home' },
  { name: 'Tentang', href: '#about' },
  { name: 'Scene', href: '#scenes' },
  { name: 'Galeri', href: '#gallery' },
  { name: 'Produksi', href: '#productions' },
  { name: 'Harga', href: '#pricing' },
  { name: 'Kontak', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className={`flex items-center gap-2 text-2xl font-bold transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
          <Film size={28} className="text-amber-500" />
          <span>Casa Cibubur</span>
        </a>

        <div className="hidden lg:flex gap-6">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-medium transition-colors ${scrolled ? 'text-gray-700 hover:text-amber-600' : 'text-gray-200 hover:text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className={scrolled ? 'text-gray-900' : 'text-white'} /> : <Menu className={scrolled ? 'text-gray-900' : 'text-white'} />}
        </button>
      </div>
      
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md shadow-lg absolute w-full py-4 flex flex-col items-center gap-4">
          {links.map((link) => (
            <a key={link.name} href={link.href} className="text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}