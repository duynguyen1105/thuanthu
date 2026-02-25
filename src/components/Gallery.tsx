'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import OptimizedImage from './ui/OptimizedImage'
import Lightbox from './ui/Lightbox'
import { IMAGES } from '../config/images'

const galleryImages = [
  { src: IMAGES.weddingService, alt: 'Ford Transit trang trí đám cưới', caption: 'Dịch vụ đám cưới' },
  { src: IMAGES.groupTourism, alt: 'Đoàn du lịch cùng Ford Transit', caption: 'Du lịch nhóm' },
  { src: IMAGES.nightCity, alt: 'Ford Transit về thành phố buổi tối', caption: 'Tuyến đường xa' },
  { src: IMAGES.gallery[0], alt: 'Hoạt động Ngọc Hồi Travel 1', caption: 'Hoạt động' },
  { src: IMAGES.gallery[1], alt: 'Hoạt động Ngọc Hồi Travel 2', caption: 'Hành trình' },
  { src: IMAGES.gallery[2], alt: 'Hoạt động Ngọc Hồi Travel 3', caption: 'Kỷ niệm' },
]

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  return (
    <section className="py-24 bg-cream-dark relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
            Thư Viện Ảnh
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            Hình Ảnh <span className="gold-gradient-text">Hoạt Động</span>
          </h2>
          <p className="text-navy/50 max-w-xl mx-auto">
            Những khoảnh khắc thực tế từ các chuyến xe của Ngọc Hồi Travel.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className={`group relative cursor-pointer rounded-xl overflow-hidden ${
                i === 0 ? 'md:row-span-2' : ''
              }`}
            >
              <OptimizedImage
                src={img.src}
                alt={img.alt}
                className={`w-full ${i === 0 ? 'h-52 md:h-full min-h-[280px]' : 'h-40 sm:h-48 md:h-56'}`}
                variant="light"
                placeholderLabel={img.caption}
                onClick={() => openLightbox(i)}
              />
              {/* Hover overlay with caption */}
              <div
                className="absolute inset-0 bg-navy/0 group-hover:bg-navy/50 transition-all duration-400 flex items-end"
                onClick={() => openLightbox(i)}
              >
                <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                  <span className="text-white text-sm font-medium">{img.caption}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        images={galleryImages}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setCurrentIndex((prev) => (prev + 1) % galleryImages.length)}
        onPrev={() =>
          setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
        }
      />
    </section>
  )
}
