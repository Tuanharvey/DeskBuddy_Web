import Image from "next/image";

const BOX_CONTENTS = [
  {
    title: "Thân máy DESK BUDDY",
    detail: "Vỏ ngang bo góc 76 × 43 × 27 mm, kính đen khói phủ tràn mặt trước.",
  },
  {
    title: "Thẻ khai sinh QR / NFC",
    detail: "Mở nhanh trang điều khiển khóa đúng màu phiên bản trên iOS & Android.",
  },
  {
    title: "Cáp nguồn USB-C bọc dù",
    detail: "Đặt gọn trong khay hộp trượt chữ nhật ngang tối giản.",
  },
] as const;

export function UnboxingSection() {
  return (
    <section id="unboxing" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 aspect-[16/9] relative rounded-[28px] overflow-hidden bg-[#F5F5F7]">
          <Image
            src="/assets/images/unboxing-desk.webp"
            alt="Mở hộp Desk Buddy với hộp trượt chữ nhật ngang trên bàn gỗ"
            fill
            sizes="(max-width: 1024px) 100vw, 680px"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="space-y-2">
            <span className="text-[13px] font-semibold text-[#0071E3]">
              Mở hộp (Unboxing)
            </span>
            <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
              Chỉn chu ngay từ khoảnh khắc trượt nắp hộp.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#6E6E73]">
              Hộp trượt chữ nhật ngang đồng bộ thương hiệu DESK BUDDY, mở ra sẵn sàng đặt lên bàn học trong chưa đầy một phút.
            </p>
          </div>

          <ul className="space-y-3 pt-1">
            {BOX_CONTENTS.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl bg-[#F5F5F7] px-4 py-3.5 flex flex-col gap-0.5"
              >
                <span className="text-[14px] font-semibold text-[#1D1D1F]">
                  {item.title}
                </span>
                <span className="text-[13px] text-[#6E6E73]">{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
