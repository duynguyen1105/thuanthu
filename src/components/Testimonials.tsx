'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Anh Thanh Hùng',
    location: 'Ngọc Hồi, Kon Tum',
    quote:
      'Thuê xe đi đám cưới ở Đà Nẵng, xe Ford Transit sạch sẽ, đúng giờ từng phút. Tài xế rất chuyên nghiệp, lái an toàn qua đèo. Gia đình ai cũng hài lòng, chắc chắn sẽ thuê lại!',
  },
  {
    name: 'Chị Mai Linh',
    location: 'TP. Kon Tum',
    quote:
      'Đoàn công ty 15 người đi team building Đà Lạt. Giá cả hợp lý, xe rộng rãi thoải mái, tài xế vui vẻ nhiệt tình. Anh em ai cũng khen. Dịch vụ rất đáng giới thiệu cho bạn bè!',
  },
  {
    name: 'Anh Văn Phú',
    location: 'Đắk Glei, Kon Tum',
    quote:
      'Đi Sài Gòn đường xa nhưng rất yên tâm với tay lái của anh tài. Xe chạy êm, máy lạnh mát, nghỉ ngơi thoải mái. Nhất định sẽ gọi lại lần sau. Cảm ơn Ngọc Hồi Travel!',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="danh-gia" className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
            Đánh Giá
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            Khách Hàng <span className="gold-gradient-text">Nói Gì</span>?
          </h2>
          <p className="text-navy/50 max-w-xl mx-auto">
            Niềm tin của quý khách là động lực lớn nhất để chúng tôi phục vụ tốt hơn mỗi ngày.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
              className="bg-white rounded-xl p-7 shadow-sm border border-navy/5 relative"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-gold/15 absolute top-5 right-5" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-sm text-navy/60 leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-navy/5">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <span className="text-gold font-heading font-bold text-sm">
                    {t.name.charAt(t.name.indexOf(' ') + 1)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-sm text-navy">{t.name}</div>
                  <div className="text-xs text-navy/40">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
