'use client'

import { motion } from 'framer-motion'
import { Phone, MessageCircle } from 'lucide-react'

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Zalo */}
      <motion.a
        href="https://zalo.me/0123456789"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-zalo flex items-center justify-center shadow-lg shadow-zalo/30 hover:shadow-xl hover:shadow-zalo/40 transition-shadow"
        aria-label="Nhắn Zalo"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </motion.a>

      {/* Phone */}
      <motion.a
        href="tel:0123456789"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.7, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-lg shadow-gold/30 animate-pulse-glow"
        aria-label="Gọi điện"
      >
        <Phone className="w-6 h-6 text-navy" />
      </motion.a>
    </div>
  )
}
