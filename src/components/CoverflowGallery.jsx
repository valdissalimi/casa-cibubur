import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  { id: 1, src: './src/img/0009-dbsu476madn-01.jpg', title: 'Living Room', subtitle: 'Ruang tamu modern dengan pencahayaan alami' },
  { id: 2, src: './src/img/0006-dbnutiagfxc-01.jpg', title: 'Kitchen', subtitle: 'Dapur bersih dan elegan' },
  { id: 3, src: './src/img/0015-dae-gkigd9u-01.jpg', title: 'Bedroom', subtitle: 'Kamar tidur utama yang nyaman' },
  { id: 4, src: './src/img/0007-dbahxbngdma-01.jpg', title: 'Pool Area', subtitle: 'Kolam renang semi-olimpik' },
  { id: 5, src: './src/img/0011-dbfv1j8gzw6-01.jpg', title: 'Office', subtitle: 'Ruang kerja profesional' },
];

export default function CoverflowGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrev = () => setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  const goToNext = () => setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));

  const getSlideStyle = (index) => {
    let diff = index - currentIndex;
    if (diff > galleryImages.length / 2) diff = diff - galleryImages.length;
    else if (diff < -galleryImages.length / 2) diff = diff + galleryImages.length;

    const offset = diff;
    let transform = '', zIndex = 0, opacity = 0, width = '280px', height = '200px';

    if (offset === 0) {
      transform = 'translate(-50%, -50%) translateZ(0) rotateY(0deg) scale(1)';
      zIndex = 30; opacity = 1; width = '450px'; height = '320px';
    } else if (offset === -1) {
      transform = 'translate(-130%, -50%) translateZ(-150px) rotateY(35deg) scale(0.85)';
      zIndex = 20; opacity = 0.85; width = '350px'; height = '250px';
    } else if (offset === 1) {
      transform = 'translate(30%, -50%) translateZ(-150px) rotateY(-35deg) scale(0.85)';
      zIndex = 20; opacity = 0.85; width = '350px'; height = '250px';
    } else if (offset === -2) {
      transform = 'translate(-200%, -50%) translateZ(-250px) rotateY(45deg) scale(0.7)';
      zIndex = 10; opacity = 0.6; width = '280px'; height = '200px';
    } else if (offset === 2) {
      transform = 'translate(100%, -50%) translateZ(-250px) rotateY(-45deg) scale(0.7)';
      zIndex = 10; opacity = 0.6; width = '280px'; height = '200px';
    } else {
      return { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 0, opacity: 0, width: '0', height: '0', transition: 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)' };
    }

    return { position: 'absolute', top: '50%', left: '50%', transform, zIndex, opacity, width, height, transition: 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)' };
  };

  return (
    <section id="gallery" className="py-24 bg-gray-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Galeri <span className="text-amber-600">Lokasi</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Jelajahi berbagai area yang tersedia untuk produksi Anda</p>
        </motion.div>

        <div className="relative w-full h-[500px] flex items-center justify-center" style={{ perspective: '1200px' }}>
          {galleryImages.map((slide, index) => {
            const style = getSlideStyle(index);
            const isCenter = index === currentIndex;
            return (
              <div key={slide.id} className="absolute rounded-xl overflow-hidden shadow-2xl cursor-pointer group" style={style} onClick={() => {
                if (index !== currentIndex) {
                  const diff = index - currentIndex;
                  const wrappedDiff = diff > galleryImages.length / 2 ? diff - galleryImages.length : diff < -galleryImages.length / 2 ? diff + galleryImages.length : diff;
                  if (wrappedDiff < 0) goToPrev(); else goToNext();
                }
              }}>
                <img src={slide.src} alt={slide.title} className="w-full h-full object-cover" draggable={false} />
                {isCenter && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <h3 className="text-white text-2xl font-bold mb-1">{slide.title}</h3>
                    <p className="text-gray-200 text-sm">{slide.subtitle}</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent pointer-events-none"></div>
              </div>
            );
          })}

          {/* Sophisticated Prev Button - Light Mode */}
          <motion.button onClick={goToPrev} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="absolute z-50 group" style={{ left: '5%', top: '50%' }} aria-label="Previous slide">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-md hover:bg-gray-50 hover:border-amber-500/50 transition-all duration-300">
                <ChevronLeft className="text-gray-900 w-6 h-6 md:w-7 md:h-7 group-hover:text-amber-600 transition-colors" />
              </div>
            </div>
          </motion.button>

          {/* Sophisticated Next Button - Light Mode */}
          <motion.button onClick={goToNext} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="absolute z-50 group" style={{ right: '5%', top: '50%' }} aria-label="Next slide">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-md hover:bg-gray-50 hover:border-amber-500/50 transition-all duration-300">
                <ChevronRight className="text-gray-900 w-6 h-6 md:w-7 md:h-7 group-hover:text-amber-600 transition-colors" />
              </div>
            </div>
          </motion.button>
        </div>

        <motion.div key={currentIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center mt-6">
          <p className="text-amber-600 font-semibold text-lg">{galleryImages[currentIndex].title}</p>
          <p className="text-gray-500 text-sm">{currentIndex + 1} / {galleryImages.length}</p>
        </motion.div>
      </div>
    </section>
  );
}