import Navbar from './components/Navbar';
import SceneCard from './components/SceneCard';
import ProductionLogo from './components/ProductionLogo';
import CoverflowGallery from './components/CoverflowGallery';
import { motion } from 'framer-motion';
import {
  Clock, MapPin, Layers, Camera, Building2,
  Home, Briefcase, Bed, UtensilsCrossed, Trees,
  Sun, Car, Warehouse, Phone, Mail, MessageCircle, Instagram // <-- Added Instagram here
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
  { icon: Trees, title: 'Taman & Kolam Renang', desc: 'Area outdoor dengan kolam semi-olimpik', image: 'https://images.unsplash.com/photo-1572331165267-854da2b021b1?auto=format&fit=crop&w=800' },
  { icon: Sun, title: 'Rooftop', desc: 'Adegan matahari terbit, senja, atau malam', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800' },
  { icon: Car, title: 'Area Drop-off', desc: 'Jalan privat untuk adegan kendaraan', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800' },
  { icon: Warehouse, title: 'Area Staging', desc: 'Ruang multifungsi untuk produksi', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800' },
];

// const productions = [
//   'Wedding Agreement The Series',
//   'Kopi Kapal Api Special Mix',
//   'iBox',
//   'Tropicana Slim',
//   'Gampang Cuan',
//   'Jejak Duka Diandra',
// ];

const pricingTiers = [
  { duration: '1-3 Hari', label: 'Short Term' },
  { duration: '4-6 Hari', label: 'Medium Term' },
  { duration: '7-10 Hari', label: 'Long Term' },
  { duration: '11-29 Hari', label: 'Extended' },
  { duration: '30+ Hari', label: 'Monthly' },
];

export default function App() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="./src/img/hero.png" 
            alt="Casa Cibubur" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
              Satu Lokasi. <span className="text-amber-400">Banyak Adegan.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-4">Rumah Syuting Terpadu</p>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto"
          >
            Lokasi syuting terpadu untuk iklan, sinetron, series, hingga film layar lebar. 
            Hemat waktu, sederhanakan logistik, tekan biaya produksi.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg">
              <Phone size={20} /> Hubungi Kami
            </a>
            <a href="#scenes" className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors">
              Lihat Scene
            </a>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Tentang <span className="text-amber-600">Casa Cibubur</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Casa Cibubur adalah lokasi syuting terpadu yang dirancang untuk mempercepat proses produksi. 
                Dalam satu lokasi, tim produksi dapat mengakses beragam scene berbeda tanpa pindah tempat.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="text-amber-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-gray-500 text-sm">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <img src="./src/img/hero.png" alt="Production" className="rounded-2xl shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-amber-500 text-white p-6 rounded-2xl shadow-xl">
                <Building2 size={32} className="mb-2" />
                <p className="font-bold text-lg">2 Lantai</p>
                <p className="text-sm opacity-90">Multiple Scene</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SCENES SECTION */}
      <section id="scenes" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Pilihan Scene <span className="text-amber-600">Dalam Satu Lokasi</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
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
      <CoverflowGallery />

        {/* PRODUCTIONS SECTION */}
        <section id="productions" className="py-24 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                2054+ <span className="text-amber-600">Pengalaman Produksi</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Telah digunakan untuk berbagai iklan, series, dan film nasional
              </p>
            </motion.div>
          </div>
          
          {/* Automated Logo Carousel */}
          <div className="relative w-full">
            {/* Fade edges for smooth look */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>
            
            {/* Single Row - Scrolls Left */}
            <div className="flex overflow-hidden">
              <div className="flex animate-scroll">
                {/* First set of logos */}
                {[
                  { src: '/logos/ibox.png', alt: 'iBox' },
                  { src: '/logos/vidio.png', alt: 'Vidio' },
                  { src: '/logos/kapal-api.png', alt: 'Kapal Api' },
                  { src: '/logos/tropicana-slim.png', alt: 'Tropicana Slim' },
                  { src: '/logos/tv apple.png', alt: 'Gampang Cuan' },
                  { src: '/logos/SCTV_logo.svg', alt: 'Jejak Duka Diandra' },
                ].map((logo, index) => (
                  <ProductionLogo key={`row1-${index}`} {...logo} delay={index} />
                ))}
                
                {/* Duplicate for seamless loop (EXACT same list) */}
                {[
                  { src: '/logos/ibox.png', alt: 'iBox' },
                  { src: '/logos/vidio.png', alt: 'Vidio' },
                  { src: '/logos/kapal-api.png', alt: 'Kapal Api' },
                  { src: '/logos/tropicana-slim.png', alt: 'Tropicana Slim' },
                  { src: '/logos/tv apple.png', alt: 'Gampang Cuan' },
                  { src: '/logos/SCTV_logo.svg', alt: 'Jejak Duka Diandra' },
                ].map((logo, index) => (
                  <ProductionLogo key={`row1-dup-${index}`} {...logo} delay={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skema Harga <span className="text-amber-600">Fleksibel</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Harga sewa harian disesuaikan dengan durasi dan kebutuhan produksi Anda</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {pricingTiers.map((tier, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.05 }} className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:border-amber-500 transition-colors shadow-sm">
                <p className="text-amber-600 font-bold text-lg mb-2">{tier.duration}</p>
                <p className="text-gray-500 text-sm">{tier.label}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
            <p className="text-gray-600 mb-4">
              Pilihan sewa mencakup: <span className="text-amber-600 font-semibold">sewa preset</span>, 
              <span className="text-amber-600 font-semibold"> sewa produksi per lantai</span>, serta 
              <span className="text-amber-600 font-semibold"> paket 2 atau 3 lantai</span>
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full font-semibold transition-colors">
              <MessageCircle size={20} /> Tanya Harga
            </a>
          </motion.div>
        </div>
      </section>

         {/* CONTACT SECTION */}
   <section id="contact" className="py-24 bg-white">
     <div className="max-w-5xl mx-auto px-6">
       <motion.div 
         initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         className="text-center mb-16"
       >
         <h2 className="text-4xl md:text-5xl font-bold mb-4">
           Survey dan <span className="text-amber-600">Diskusi Produksi</span>
         </h2>
         <p className="text-gray-600 max-w-2xl mx-auto">
           Hubungi kami untuk penjadwalan survey atau diskusi kebutuhan produksi Anda
         </p>
       </motion.div>
       
       <div className="grid md:grid-cols-2 gap-12">
         <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
         >
           <h3 className="text-2xl font-bold mb-6 text-amber-600">Informasi Kontak</h3>
           <div className="space-y-6">
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                 <MapPin className="text-amber-600" size={24} />
               </div>
               <div>
                 <h4 className="text-gray-900 font-semibold mb-1">Alamat</h4>
                 <p className="text-gray-600 text-sm">
                   Kota Wisata Cibubur, Cluster Den Haag, Jl. Pesona Den Haag No.5 Blok P1, Nagrak, Kec. Gn. Putri, Kabupaten Bogor, Jawa Barat 16967
                 </p>
               </div>
             </div>
             
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                 <Mail className="text-amber-600" size={24} />
               </div>
               <div>
                 <h4 className="text-gray-900 font-semibold mb-1">Email</h4>
                 <a href="mailto:casacibubur@gmail.com" className="text-gray-600 hover:text-amber-600 transition">
                   casacibubur@gmail.com
                 </a>
               </div>
             </div>
             
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                 <Phone className="text-amber-600" size={24} />
               </div>
               <div>
                 <h4 className="text-gray-900 font-semibold mb-1">WhatsApp</h4>
                 <div className="space-y-1">
                   <a href="https://wa.me/628111995073" className="block text-gray-600 hover:text-amber-600 transition">
                     +62 811 1995 073 - Khadafi
                   </a>
                   <a href="https://wa.me/6287784878757" className="block text-gray-600 hover:text-amber-600 transition">
                     +62 877 8487 8757 - Aziz
                   </a>
                 </div>
               </div>
             </div>

             {/* NEW INSTAGRAM BLOCK */}
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                 <Instagram className="text-amber-600" size={24} />
               </div>
               <div>
                 <h4 className="text-gray-900 font-semibold mb-1">Instagram</h4>
                 <a 
                   href="https://www.instagram.com/casa.cibubur/" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="block text-gray-600 hover:text-amber-600 transition"
                 >
                   @casa.cibubur
                 </a>
               </div>
             </div>

           </div>
         </motion.div>

         <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
         >
           <h3 className="text-2xl font-bold mb-6 text-amber-600">Kirim Pesan</h3>
           <form 
             name="contact"
             method="POST" 
             data-netlify="true"
             className="space-y-4"
             onSubmit={(e) => {
               e.preventDefault();
               const formData = new FormData(e.target);

               if (import.meta.env.PROD) {
                 // ✅ PRODUCTION MODE: Send data to Netlify
                 fetch('/', {
                   method: 'POST',
                   headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                   body: new URLSearchParams(formData).toString(),
                 })
                   .then(() => {
                     alert('Terima kasih! Pesan Anda telah terkirim.');
                     e.target.reset();
                   })
                   .catch((error) => alert('Terjadi kesalahan. Silakan coba lagi.'));
               } else {
                 //  LOCAL DEVELOPMENT MODE: Do not send
                 console.log('Form data captured (Local Dev):', Object.fromEntries(formData));
                 alert('Form submission is disabled in local development. Deploy to Netlify to test.');
               }
             }}
           >
             {/* Hidden field required by Netlify */}
             <input type="hidden" name="form-name" value="contact" />

             <input 
               type="text" 
               name="name"
               placeholder="Nama Produksi / Perusahaan" 
               required
               className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-amber-500 transition"
             />
             <input 
               type="email" 
               name="email"
               placeholder="Email" 
               required
               className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-amber-500 transition"
             />
             <input 
               type="tel" 
               name="phone"
               placeholder="Nomor WhatsApp" 
               required
               className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-amber-500 transition"
             />
             <textarea 
               name="message"
               placeholder="Kebutuhan Produksi Anda" 
               rows="4"
               required
               className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-amber-500 transition resize-none"
             ></textarea>
             <button 
               type="submit"
               className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-xl font-semibold transition-colors shadow-sm"
             >
               Kirim Pesan
             </button>
           </form>
         </motion.div>
       </div>
     </div>
   </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-500">&copy; {new Date().getFullYear()} Casa Cibubur. Satu Lokasi. Banyak Adegan.</p>
        </div>
      </footer>
    </div>
  );
}