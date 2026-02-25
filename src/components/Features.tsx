'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Shield, Armchair, Clock, BadgeDollarSign, Target, Star } from 'lucide-react'
import OptimizedImage from './ui/OptimizedImage'
import { IMAGES } from '../config/images'

const features = [
  {
    icon: Shield,
    title: 'An Toàn Là Số 1',
    description:
      'Ford Transit được bảo dưỡng định kỳ tại hãng, tài xế hơn 10 năm kinh nghiệm lái xe đường dài an toàn.',
  },
  {
    icon: Armchair,
    title: 'Ford Transit 16 Chỗ',
    description:
      'Ghế ngồi êm ái, khoảng cách rộng rãi, điều hòa mát lạnh — thoải mái cho mọi hành trình.',
    hasImage: true,
  },
  {
    icon: Clock,
    title: 'Đúng Giờ Cam Kết',
    description:
      'Luôn đón đúng hẹn, lịch trình chi tiết, không để quý khách phải chờ đợi.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Giá Cả Hợp Lý',
    description:
      'Báo giá minh bạch, không phát sinh chi phí ẩn. Ưu đãi đặc biệt cho đoàn và khách quen.',
  },
  {
    icon: Target,
    title: 'Đa Dạng Dịch Vụ',
    description:
      'Đám cưới, du lịch, hội nghị, đưa đón sân bay — phục vụ mọi nhu cầu di chuyển.',
  },
  {
    icon: Star,
    title: 'Phục Vụ Tận Tâm',
    description:
      'Tài xế thân thiện, hỗ trợ hành lý miễn phí, nước uống trên xe — chuyến đi trọn vẹn.',
  },
]

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="dich-vu" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gold/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
            Dịch Vụ
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            Tại Sao Chọn <span className="gold-gradient-text">Ngọc Hồi Travel</span>?
          </h2>
          <p className="text-navy/50 max-w-2xl mx-auto">
            Chúng tôi mang đến dịch vụ xe Ford Transit 16 chỗ chất lượng cao,
            đáp ứng mọi nhu cầu di chuyển từ Ngọc Hồi đi khắp cả nước.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-xl p-6 sm:p-7 shadow-sm border border-navy/5 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500 overflow-hidden"
            >
              {/* Gold top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                <feature.icon className="w-6 h-6 text-gold" />
              </div>

              <h3 className="font-heading text-lg font-semibold text-navy mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-navy/50 leading-relaxed">
                {feature.description}
              </p>

              {/* Interior image for the Transit card */}
              {feature.hasImage && (
                <div className="mt-4 rounded-lg overflow-hidden">
                  <OptimizedImage
                    src={IMAGES.busInterior}
                    alt="Nội thất Ford Transit 16 chỗ"
                    className="w-full h-32"
                    variant="light"
                    placeholderLabel="Ảnh nội thất Ford Transit"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
