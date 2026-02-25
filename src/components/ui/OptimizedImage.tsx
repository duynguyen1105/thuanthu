'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'

interface OptimizedImageProps {
  src: string
  alt: string
  className?: string
  placeholderLabel?: string
  variant?: 'dark' | 'light'
  onClick?: () => void
}

export default function OptimizedImage({
  src,
  alt,
  className = '',
  placeholderLabel,
  variant = 'dark',
  onClick,
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const isDark = variant === 'dark'
  const bgColor = isDark ? 'bg-navy-light' : 'bg-cream-dark'
  const textColor = isDark ? 'text-gold/60' : 'text-navy/40'
  const iconColor = isDark ? 'text-gold/30' : 'text-navy/20'

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {/* Placeholder */}
      {(!loaded || error) && (
        <div
          className={`absolute inset-0 ${bgColor} flex flex-col items-center justify-center gap-3 p-4`}
        >
          <Camera className={`w-10 h-10 ${iconColor}`} strokeWidth={1.5} />
          <span className={`text-xs text-center ${textColor} font-medium tracking-wide`}>
            {placeholderLabel || alt || 'Ảnh sẽ cập nhật sau'}
          </span>
        </div>
      )}

      {/* Actual image */}
      {inView && !error && (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </div>
  )
}
