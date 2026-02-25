import type { Metadata } from 'next'
import { Be_Vietnam_Pro, Playfair_Display } from 'next/font/google'
import './globals.css'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
})

export const metadata: Metadata = {
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
  title: 'Ngọc Hồi Travel — Xe Du Lịch 16 Chỗ Kon Tum | Cho Thuê Ford Transit',
  description:
    'Dịch vụ cho thuê xe du lịch Ford Transit 16 chỗ tại Ngọc Hồi, Kon Tum. Xe 16 chỗ Kontum đi Đà Nẵng, Đà Lạt, Sài Gòn, Pleiku. Du lịch Ngọc Hồi — phục vụ tận tâm, an toàn, giá hợp lý.',
  keywords:
    'xe du lịch, xe du lịch Ngọc Hồi, du lịch Ngọc Hồi, xe 16 chỗ Kontum, xe 16 chỗ Kon Tum, dịch vụ du lịch, cho thuê xe Kon Tum, Ford Transit 16 chỗ, xe du lịch Kon Tum, thuê xe đám cưới Kon Tum, xe đi Đà Nẵng, xe đi Sài Gòn, xe đi Đà Lạt, xe du lịch Tây Nguyên, dịch vụ xe du lịch Ngọc Hồi, xe đưa đón sân bay Kon Tum',
  authors: [{ name: 'Ngọc Hồi Travel' }],
  robots: 'index, follow',
  metadataBase: new URL('https://ngochoitravel.vn'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://ngochoitravel.vn/',
    title: 'Ngọc Hồi Travel — Xe Du Lịch 16 Chỗ Kon Tum',
    description:
      'Cho thuê xe Ford Transit 16 chỗ chất lượng cao tại Ngọc Hồi, Kon Tum. Phục vụ du lịch, đám cưới, hội nghị — đi khắp cả nước.',
    images: '/images/bus-exterior.png',
    locale: 'vi_VN',
    siteName: 'Ngọc Hồi Travel',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ngọc Hồi Travel — Xe Du Lịch 16 Chỗ Kon Tum',
    description:
      'Cho thuê xe Ford Transit 16 chỗ chất lượng cao tại Ngọc Hồi, Kon Tum. Du lịch, đám cưới, hội nghị.',
    images: '/images/bus-exterior.png',
  },
  other: {
    'geo.region': 'VN-28',
    'geo.placename': 'Ngọc Hồi, Kon Tum',
    'geo.position': '14.6833;107.6500',
    ICBM: '14.6833, 107.6500',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Ngọc Hồi Travel',
  description:
    'Dịch vụ cho thuê xe du lịch Ford Transit 16 chỗ tại Ngọc Hồi, Kon Tum. Phục vụ du lịch, đám cưới, hội nghị, đưa đón sân bay.',
  url: 'https://ngochoitravel.vn',
  telephone: '+84123456789',
  image: 'https://ngochoitravel.vn/images/bus-exterior.png',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ngọc Hồi',
    addressRegion: 'Kon Tum',
    addressCountry: 'VN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 14.6833,
    longitude: 107.65,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  priceRange: '$$',
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 14.6833,
      longitude: 107.65,
    },
    geoRadius: '1000 km',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Dịch vụ xe du lịch',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Cho thuê xe du lịch Ford Transit 16 chỗ',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Xe đưa đón đám cưới Kon Tum',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Xe du lịch Ngọc Hồi đi Đà Nẵng, Đà Lạt, Sài Gòn',
        },
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${playfairDisplay.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
