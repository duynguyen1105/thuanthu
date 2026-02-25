'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, MessageCircle } from 'lucide-react'
import OptimizedImage from './ui/OptimizedImage'
import { IMAGES } from '../config/images'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 bg-cream-dark relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0">
            <OptimizedImage
              src={IMAGES.abstractBg}
              alt="Nền trang trí"
              className="w-full h-full"
              variant="dark"
              placeholderLabel="Nền trừu tượng navy + gold"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-[60px]" />

          {/* Content */}
          <div className="relative z-10 text-center py-16 px-6 sm:py-20 sm:px-12 lg:py-24 lg:px-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            >
              Sẵn Sàng Cho Chuyến Đi{' '}
              <span className="gold-gradient-text">Tiếp Theo</span>?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-white/50 max-w-xl mx-auto mb-8 sm:mb-10 text-base sm:text-lg"
            >
              Liên hệ ngay để đặt xe Ford Transit 16 chỗ. Báo giá nhanh, tư vấn tận tâm,
              phục vụ 24/7.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <a
                href="tel:0123456789"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-gold text-navy font-semibold rounded-full hover:bg-gold-light transition-all duration-300 animate-pulse-glow text-base"
              >
                <Phone className="w-5 h-5" />
                0123.456.789
              </a>
              <a
                href="https://zalo.me/0123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-white/20 text-white rounded-full hover:border-gold/50 hover:text-gold transition-all duration-300 text-base"
              >
                <MessageCircle className="w-5 h-5" />
                Nhắn Zalo
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
