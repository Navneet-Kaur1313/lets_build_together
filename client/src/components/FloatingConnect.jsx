import { motion } from 'framer-motion';
import { WhatsAppIcon } from './Icons';

export default function FloatingConnect() {
  return (
    <motion.a
      href="https://wa.me/16477131806"
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with owner on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <WhatsAppIcon size={24} />
    </motion.a>
  );
}
