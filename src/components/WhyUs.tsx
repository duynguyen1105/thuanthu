'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import OptimizedImage from './ui/OptimizedImage'
import { IMAGES } from '../config/images'

const reasons = [
  {
    number: '01',
    title: 'Kinh Nghiệm Dày Dặn',
    description:
      'Hơn 10 năm kinh nghiệm lái xe Ford Transit trên mọi cung đường từ Tây Nguyên đến các tỉnh thành lớn. Am hiểu từng con đường, từng khúc cua.',
  },
  {
    number: '02',
    title: 'Xe Luôn Trong Tình Trạng Tốt Nhất',
    description:
      'Ford Transit được bảo dưỡng định kỳ tại trung tâm dịch vụ ủy quyền của Ford. Kiểm tra kỹ thuật toàn diện trước mỗi chuyến đi.',
  },
  {
    number: '03',
    title: 'Linh Hoạt & Tận Tâm',
    description:
      'Phục vụ 24/7, lịch trình linh hoạt theo yêu cầu. Tư vấn tuyến đường miễn phí, hỗ trợ khách hàng nhiệt tình.',
  },
  {
    number: '04',
    title: 'Được Khách Hàng Tin Tưởng',
    description:
      'Hàng nghìn khách hàng hài lòng, phần lớn đến từ giới thiệu của người quen. Uy tín được xây dựng qua từng chuyến xe.',
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="ve-chung-toi" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative bg-navy rounded-2xl p-3 shadow-2xl shadow-navy/20">
              <OptimizedImage
                src={IMAGES.driverPortrait}
                alt="Tài xế Ngọc Hồi Travel"
                className="w-full aspect-[3/4] rounded-xl"
                variant="dark"
                placeholderLabel="Ảnh tài xế chuyên nghiệp"
              />

              {/* Decorative rotating rings */}
              <div className="absolute -top-8 -right-8 w-40 h-40 pointer-events-none">
                <div className="absolute inset-0 border-2 border-dashed border-gold/20 rounded-full animate-spin-slow" />
                <div className="absolute inset-4 border border-gold/10 rounded-full animate-spin-slow-reverse" />
              </div>

              {/* Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-navy/90 backdrop-blur-sm border border-gold/20 rounded-xl px-5 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold font-heading font-bold text-sm">10+</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">Năm Kinh Nghiệm</div>
                    <div className="text-white/40 text-xs">Lái xe đường dài chuyên nghiệp</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
                Về Chúng Tôi
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
                Vì Sao Khách Hàng{' '}
                <span className="gold-gradient-text">Tin Tưởng</span> Chúng Tôi?
              </h2>
              <p className="text-navy/50 mb-8">
                Hơn 10 năm phục vụ, chúng tôi tự hào mang đến sự an tâm trên mọi hành trình.
              </p>
            </motion.div>

            <div className="space-y-6 sm:space-y-8">
              {reasons.map((reason, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 * i, duration: 0.5 }}
                  className="flex gap-5"
                >
                  <span className="text-3xl font-heading font-bold text-gold/20 shrink-0 leading-none mt-1">
                    {reason.number}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy mb-1.5">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-navy/50 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
