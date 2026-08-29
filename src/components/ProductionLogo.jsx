import { motion } from 'framer-motion';

export default function ProductionLogo({ name, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.1 }}
      whileHover={{ scale: 1.1 }}
      className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl px-8 py-6 flex items-center justify-center hover:border-amber-500 transition-colors"
    >
      <span className="text-white font-semibold text-lg text-center">{name}</span>
    </motion.div>
  );
}