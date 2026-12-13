export function Footer() {
  return (
    <footer className="bg-[#F5F5F7] border-t border-zinc-200/80 py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[15px] font-semibold text-[#1D1D1F]">
            DESK BUDDY · Thế hệ đầu tiên
          </p>
          <p className="text-[13px] text-[#6E6E73]">
            Thân ngang bo tròn 76 × 43 × 27 mm · Màn IPS 320×172 px · Thanh cảm ứng 48–52 mm.
          </p>
        </div>
        <p className="text-[13px] text-[#6E6E73] max-w-sm sm:text-right">
          Chạm thẻ khai sinh QR / NFC hoặc ghép Bluetooth để mở trang điều khiển khóa riêng theo từng phiên bản.
        </p>
      </div>
    </footer>
  );
}
