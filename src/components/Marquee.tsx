export default function Marquee() {
  const text =
    'An Toàn Tuyệt Đối \u2022 Ford Transit 16 Chỗ \u2022 Tài Xế Kinh Nghiệm \u2022 Giá Cả Hợp Lý \u2022 Phục Vụ Tận Tâm \u2022 Đúng Giờ Cam Kết \u2022 Ngọc Hồi — Kon Tum \u2022 '

  return (
    <div className="bg-navy py-5 overflow-hidden border-y border-gold/10">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...Array(4)].map((_, i) => (
          <span
            key={i}
            className="text-gold/40 text-sm font-medium tracking-[0.15em] uppercase mx-0"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
