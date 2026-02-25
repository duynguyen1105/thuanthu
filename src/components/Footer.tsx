import { Phone, MapPin, Clock, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="font-heading text-xl font-bold text-white">
                Ngọc Hồi <span className="text-gold">Travel</span>
              </span>
              <p className="text-white/30 text-xs mt-1 tracking-wide">Dịch vụ xe du lịch</p>
            </div>
            <p className="text-sm text-white/40 leading-relaxed">
              Dịch vụ cho thuê xe du lịch Ford Transit 16 chỗ cao cấp tại Ngọc Hồi, Kon Tum.
              Xe 16 chỗ Kontum phục vụ du lịch Ngọc Hồi, đám cưới, hội nghị — đi khắp cả nước.
            </p>
          </div>

          {/* Popular routes */}
          <div>
            <h4 className="font-heading font-semibold text-gold mb-4 text-sm tracking-wide">
              Tuyến Phổ Biến
            </h4>
            <ul className="space-y-2.5">
              {[
                'Ngọc Hồi → TP. Kon Tum',
                'Ngọc Hồi → Pleiku',
                'Ngọc Hồi → Đà Nẵng',
                'Ngọc Hồi → TP. HCM',
                'Ngọc Hồi → Đà Lạt',
              ].map((route) => (
                <li key={route} className="text-sm text-white/30 hover:text-gold/70 transition-colors cursor-pointer">
                  {route}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-gold mb-4 text-sm tracking-wide">
              Dịch Vụ
            </h4>
            <ul className="space-y-2.5">
              {[
                'Du lịch theo đoàn',
                'Đưa đón đám cưới',
                'Hội nghị, sự kiện',
                'Đưa đón sân bay',
                'Thuê xe dài ngày',
              ].map((service) => (
                <li key={service} className="text-sm text-white/30 hover:text-gold/70 transition-colors cursor-pointer">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-gold mb-4 text-sm tracking-wide">
              Liên Hệ
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/40">
                <Phone className="w-4 h-4 text-gold/50 mt-0.5 shrink-0" />
                <a href="tel:0123456789" className="hover:text-gold transition-colors">
                  0123.456.789
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/40">
                <MapPin className="w-4 h-4 text-gold/50 mt-0.5 shrink-0" />
                <span>Ngọc Hồi, Kon Tum, Việt Nam</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/40">
                <Clock className="w-4 h-4 text-gold/50 mt-0.5 shrink-0" />
                <span>Phục vụ 24/7</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/40">
                <Mail className="w-4 h-4 text-gold/50 mt-0.5 shrink-0" />
                <span>lienhe@ngochoitravel.vn</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/20">
            &copy; 2026 Ngọc Hồi Travel. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Made with <span className="text-red-400">&hearts;</span> tại Kon Tum
          </p>
        </div>
      </div>
    </footer>
  )
}
