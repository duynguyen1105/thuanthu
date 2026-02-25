'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, MapPin, Shield, Clock, Users } from 'lucide-react'
import OptimizedImage from './ui/OptimizedImage'
import { IMAGES } from '../config/images'

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy">
      {/* Background image */}
      <div className="absolute inset-0">
        <OptimizedImage
          src={IMAGES.heroBanner}
          alt="Ford Transit trên đường Tây Nguyên"
          className="w-full h-full"
          variant="dark"
          placeholderLabel="Hero Banner — Ford Transit trên đường cao nguyên"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(200,164,92,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,164,92,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold/3 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 lg:pt-36 lg:pb-28 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-gold font-medium">
                Đang nhận đặt xe — Phục vụ 24/7
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Dịch Vụ{' '}
              <span className="gold-gradient-text">Xe Du Lịch</span>{' '}
              Chất Lượng Cao
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-base sm:text-lg text-white/60 mb-8 max-w-lg leading-relaxed"
            >
              Cho thuê xe Ford Transit 16 chỗ cao cấp tại Ngọc Hồi, Kon Tum.
              Phục vụ du lịch, đám cưới, hội nghị — đi khắp mọi miền đất nước.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 sm:gap-4 mb-10"
            >
              <a
                href="tel:0123456789"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-navy font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-xl hover:shadow-gold/20 text-sm"
              >
                <Phone className="w-4 h-4" />
                Gọi Đặt Xe
              </a>
              <a
                href="#tuyen-duong"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/20 text-white rounded-full hover:border-gold/50 hover:text-gold transition-all duration-300 text-sm"
              >
                <MapPin className="w-4 h-4" />
                Xem Tuyến Đường
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-6 sm:gap-8"
            >
              {[
                { icon: Shield, value: 10, suffix: '+', label: 'Năm kinh nghiệm' },
                { icon: Clock, value: 5000, suffix: '+', label: 'Chuyến an toàn' },
                { icon: Users, value: 16, suffix: '', label: 'Chỗ ngồi thoải mái' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white font-heading">
                      <Counter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs text-white/40">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Bus card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="hidden lg:block"
          >
            <div className="animate-float">
              <div className="relative rounded-2xl overflow-hidden border border-gold/20 shadow-2xl shadow-gold/10">
                <OptimizedImage
                  src={IMAGES.busExterior}
                  alt="Ford Transit 16 chỗ Ngọc Hồi Travel"
                  className="w-full aspect-[4/3]"
                  variant="dark"
                  placeholderLabel="Ảnh Ford Transit — Xe 16 chỗ cao cấp"
                />
                {/* Route overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy via-navy/80 to-transparent p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-gold animate-pulse" />
                    <span className="text-gold font-heading font-semibold text-lg tracking-wide">
                      Ngọc Hồi → Cả Nước
                    </span>
                  </div>
                  <p className="text-white/40 text-xs mt-1">
                    Ford Transit 16 chỗ • Xuất phát từ Kon Tum
                  </p>
                </div>
                {/* Border glow effect */}
                <div className="absolute inset-0 rounded-2xl border border-gold/10" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
