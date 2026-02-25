'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import OptimizedImage from './ui/OptimizedImage'
import { IMAGES } from '../config/images'

const routes = [
  {
    emoji: '\ud83c\udfd4\ufe0f',
    destination: 'TP. Kon Tum',
    tag: 'N\u1ed9i t\u1ec9nh',
    detail: 'Ph\u1ee5c v\u1ee5 h\u00e0ng ng\u00e0y',
  },
  {
    emoji: '\ud83c\udfc6',
    destination: 'Pleiku, Gia Lai',
    tag: 'T\u00e2y Nguy\u00ean',
    detail: '~150km',
  },
  {
    emoji: '\ud83c\udfd6\ufe0f',
    destination: '\u0110\u00e0 N\u1eb5ng',
    tag: 'Mi\u1ec1n Trung',
    detail: '\u0110\u01b0\u1eddng b\u1ed9 qua \u0111\u00e8o \u0111\u1eb9p',
  },
  {
    emoji: '\ud83c\udf38',
    destination: '\u0110\u00e0 L\u1ea1t',
    tag: 'Th\u00e0nh ph\u1ed1 ng\u00e0n hoa',
    detail: '~350km',
  },
  {
    emoji: '\ud83c\udfd9\ufe0f',
    destination: 'TP. H\u1ed3 Ch\u00ed Minh',
    tag: 'S\u00e0i G\u00f2n',
    detail: 'Tuy\u1ebfn ph\u1ed5 bi\u1ebfn',
  },
  {
    emoji: '\ud83c\udf0a',
    destination: 'Quy Nh\u01a1n',
    tag: 'Duy\u00ean h\u1ea3i mi\u1ec1n Trung',
    detail: '',
  },
  {
    emoji: '\ud83c\udfdb\ufe0f',
    destination: 'Hu\u1ebf',
    tag: 'C\u1ed1 \u0111\u00f4',
    detail: 'Di s\u1ea3n v\u0103n h\u00f3a',
  },
  {
    emoji: '\u2728',
    destination: 'V\u00e0 c\u00e1c t\u1ec9nh th\u00e0nh kh\u00e1c...',
    tag: '',
    detail: 'Li\u00ean h\u1ec7 \u0111\u1ec3 \u0111\u01b0\u1ee3c b\u00e1o gi\u00e1 nhanh nh\u1ea5t',
    isSpecial: true,
  },
]

export default function Routes() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="tuyen-duong" className="relative py-24 overflow-hidden">
      {/* Background image with heavy overlay */}
      <div className="absolute inset-0">
        <OptimizedImage
          src={IMAGES.scenicRoute}
          alt="Đường Tây Nguyên nhìn từ trên cao"
          className="w-full h-full"
          variant="dark"
          placeholderLabel="Đường cao nguyên — nền tuyến đường"
        />
        <div className="absolute inset-0 bg-navy/95" />
      </div>

      {/* Decorative glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
            Tuyến Đường
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
            Ngọc Hồi Đi <span className="gold-gradient-text">Khắp Nơi</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto">
            Xuất phát từ Ngọc Hồi, Kon Tum — chúng tôi đưa quý khách đến mọi tỉnh thành
            trên cả nước với xe Ford Transit 16 chỗ thoải mái.
          </p>
        </motion.div>

        {/* Routes grid */}
        <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
          {routes.map((route, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
              className={`group relative flex items-center justify-between p-4 sm:p-5 rounded-xl border transition-all duration-400 cursor-pointer ${
                route.isSpecial
                  ? 'border-gold/30 bg-gold/5 hover:bg-gold/10 col-span-full'
                  : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-gold/20'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{route.emoji}</span>
                <div>
                  <div className="flex items-center gap-3">
                    {!route.isSpecial && (
                      <span className="text-white/30 text-sm">Ngọc Hồi →</span>
                    )}
                    <span
                      className={`font-heading font-semibold ${
                        route.isSpecial ? 'text-gold' : 'text-white'
                      }`}
                    >
                      {route.destination}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    {route.tag && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gold/10 text-gold/70">
                        {route.tag}
                      </span>
                    )}
                    {route.detail && (
                      <span className="text-xs text-white/30">{route.detail}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Arrow slide-in on hover */}
              <div className="overflow-hidden w-8">
                <ArrowRight className="w-5 h-5 text-gold translate-x-10 group-hover:translate-x-0 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
