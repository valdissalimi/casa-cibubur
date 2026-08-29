import Navbar from './components/Navbar';
import SceneCard from './components/SceneCard';
import ProductionLogo from './components/ProductionLogo';
import { motion } from 'framer-motion';
import { 
  Clock, MapPin, Layers, Camera, Building2, 
  Home, Briefcase, Bed, UtensilsCrossed, TreePine, 
  Sun, Car, Warehouse, Phone, Mail, MessageCircle
} from 'lucide-react';

const benefits = [
  { icon: Clock, title: 'Efisiensi Waktu', desc: 'Multiple scene dalam satu lokasi tanpa pindah tempat' },
  { icon: MapPin, title: 'Akses Mudah', desc: '±5 menit dari Exit Tol Nagrak, akses jalan utama' },
  { icon: Layers, title: 'Fleksibel', desc: 'Sewa per ruang, per lantai, atau paket lengkap' },
  { icon: Camera, title: 'Produksi Lengkap', desc: 'Area staging, make-up, wardrobe, dan briefing' },
];

const scenes = [
  { icon: Home, title: 'Rumah Keluarga Modern', desc: 'Interior rumah keluarga dengan desain kontemporer', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800' },
  { icon: Briefcase, title: 'Kantor Eksekutif', desc: 'Ruang rapat dan kantor profesional', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800' },
  { icon: Bed, title: 'Kamar Tidur', desc: 'Kamar tidur utama dan tambahan', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800' },
  { icon: UtensilsCrossed, title: 'Dapur & Ruang Makan', desc: 'Dapur bersih dan area makan elegan', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800' },
  { icon: TreePine, title: 'Taman & Kolam Renang', desc: 'Area outdoor dengan kolam semi-olimpik', image: 'https://images.unsplash.com/photo-1572331165267-854da2b021b1?auto=format&fit=crop&w=800' },
  { icon: Sun, title: 'Rooftop', desc: 'Adegan matahari terbit, senja, atau malam', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800' },
  { icon: Car, title: 'Area Drop-off', desc: 'Jalan privat untuk adegan kendaraan', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800' },
  { icon: Warehouse, title: 'Area Staging', desc: 'Ruang multifungsi untuk produksi', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800' },
];

const productions = [
  'Wedding Agreement The Series',
  'Kopi Kapal Api Special Mix',
  'iBox',
  'Tropicana Slim',
  'Gampang Cuan',
  'Jejak Duka Diandra',
];

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800', title: 'Living Room', span: 'md:col-span-2 md:row-span-2' },
  { id: 2, src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800', title: 'Kitchen', span: '' },
  { id: 3, src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800', title: 'Bedroom', span: '' },
  { id: 4, src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800', title: 'Pool Area', span: 'md:col-span-2' },
  { id: 5, src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=800', title: 'Office', span: '' },
];

const pricingTiers = [
  { duration: '1-3 Hari', label: 'Short Term' },
  { duration: '4-6 Hari', label: 'Medium Term' },
  { duration: '7-10 Hari', label: 'Long Term' },
  { duration: '11-29 Hari', label: 'Extended' },
  { duration: '30+ Hari', label: 'Monthly' },
];

export default function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1920" 
            alt="Casa Cibubur" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Satu Lokasi. <span className="text-amber-500">Banyak Adegan.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4">
              Rumah Syuting Terpadu
            </p>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-3xl mx-auto"
          >
            Lokasi syuting terpadu untuk iklan, sinetron, series, hingga film layar lebar. 
            Hemat waktu, sederhanakan logistik, tekan biaya produksi.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a 
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-full text-lg font-semibold transition-colors"
            >
              <Phone size={20} /> Hubungi Kami
            </a>
            <a 
              href="#scenes"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors"
            >
              Lihat Scene
            </a>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Tentang <span className="text-amber-500">Casa Cibubur</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Casa Cibubur adalah lokasi syuting terpadu yang dirancang untuk mempercepat proses produksi. 
                Dalam satu lokasi, tim produksi dapat mengakses beragam scene berbeda tanpa pindah tempat.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="text-amber-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-gray-500 text-sm">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800" 
                alt="Production"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber-500 text-black p-6 rounded-2xl shadow-xl">
                <Building2 size={32} className="mb-2" />
                <p className="font-bold text-lg">2 Lantai</p>
                <p className="text-sm">Multiple Scene</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SCENES SECTION */}
      <section id="scenes" className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Pilihan Scene <span className="text-amber-500">Dalam Satu Lokasi</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Beragam setting siap digunakan untuk berbagai kebutuhan produksi Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {scenes.map((scene, index) => (
              <SceneCard key={index} {...scene} />
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Galeri Lokasi</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Jelajahi berbagai area yang tersedia untuk produksi Anda
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]"
          >
            {galleryImages.map((img) => (
              <motion.div 
                key={img.id} 
                variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.span}`}
              >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <h3 className="text-white text-2xl font-bold">{img.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRODUCTIONS SECTION */}
      <section id="productions" className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Dipercaya Oleh <span className="text-amber-500">Produksi Nasional</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Telah digunakan untuk berbagai iklan, series, dan film ternama
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {productions.map((production, index) => (
              <ProductionLogo key={index} name={production} delay={index} />
            ))}
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-24 bg-gray-900">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skema Harga <span className="text-amber-500">Fleksibel</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Harga sewa harian disesuaikan dengan durasi dan kebutuhan produksi Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 rounded-2xl p-6 text-center hover:border-amber-500 transition-colors"
              >
                <p className="text-amber-500 font-bold text-lg mb-2">{tier.duration}</p>
                <p className="text-gray-400 text-sm">{tier.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-black/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center"
          >
            <p className="text-gray-300 mb-4">
              Pilihan sewa mencakup: <span className="text-amber-500 font-semibold">sewa preset</span>, 
              <span className="text-amber-500 font-semibold"> sewa produksi per lantai</span>, serta 
              <span className="text-amber-500 font-semibold"> paket 2 atau 3 lantai</span>
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-6 py-3 rounded-full font-semibold transition-colors"
            >
              <MessageCircle size={20} /> Tanya Harga
            </a>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Hubungi <span className="text-amber-500">Kami</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Survey dan diskusi kebutuhan produksi Anda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-amber-500">Informasi Kontak</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Alamat</h4>
                    <p className="text-gray-400 text-sm">
                      Kota Wisata Cibubur, Cluster Den Haag,<br />
                      Jl. Pesona Den Haag No.5 Blok P1,<br />
                      Nagrak, Kec. Gn. Putri,<br />
                      Kabupaten Bogor, Jawa Barat 16967
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <a href="mailto:casacibubur@gmail.com" className="text-gray-400 hover:text-amber-500 transition">
                      casacibubur@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">WhatsApp</h4>
                    <div className="space-y-1">
                      <a href="https://wa.me/628111995073" className="block text-gray-400 hover:text-amber-500 transition">
                        +62 811 1995 073 - Khadafi
                      </a>
                      <a href="https://wa.me/6287784878757" className="block text-gray-400 hover:text-amber-500 transition">
                        +62 877 8487 8757 - Aziz
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-amber-500">Kirim Pesan</h3>
              <form 
                className="space-y-4"
                onSubmit={(e) => { e.preventDefault(); alert('Terima kasih! Kami akan segera menghubungi Anda.'); }}
              >
                <input 
                  type="text" 
                  placeholder="Nama Produksi / Perusahaan" 
                  required
                  className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  required
                  className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition"
                />
                <input 
                  type="tel" 
                  placeholder="Nomor WhatsApp" 
                  required
                  className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition"
                />
                <textarea 
                  placeholder="Kebutuhan Produksi Anda" 
                  rows="4"
                  required
                  className="w-full px-6 py-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition resize-none"
                ></textarea>
                <button 
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-black py-4 rounded-xl font-semibold transition-colors"
                >
                  Kirim Pesan
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} Casa Cibubur. Satu Lokasi. Banyak Adegan.
          </p>
        </div>
      </footer>
    </div>
  );
}