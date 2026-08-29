import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ProductionLogo({ src, alt, delay }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay * 0.05 }}
      className="flex-shrink-0 w-48 h-24 md:w-56 md:h-28 bg-white border border-gray-200 rounded-xl px-6 py-4 flex items-center justify-center hover:border-amber-500 hover:shadow-lg transition-all duration-300 mx-3"
    >
      {!imgError && src ? (
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-full object-contain"
          draggable={false}
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="text-gray-700 font-semibold text-lg text-center">{alt}</span>
      )}
    </motion.div>
  );
}