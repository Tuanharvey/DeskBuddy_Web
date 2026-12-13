import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative bg-[#050608] text-white overflow-hidden pt-16 sm:pt-20 pb-14"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        <span className="text-[13px] sm:text-[14px] font-semibold tracking-wide text-[#38BDF8] mb-3">
          DESK BUDDY · Thế hệ đầu tiên
        </span>
        <h1 className="text-[36px] sm:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-balance max-w-2xl">
          Một người bạn.
          <br />
          Trên góc bàn.
        </h1>
        <p className="mt-4 text-[16px] sm:text-[18px] text-zinc-400 max-w-xl text-pretty">
          Thiết kế ngang bo tròn mềm mại 76 × 43 mm, mặt kính đen khói liền mạch và thanh cảm ứng phẳng ngay trên đỉnh đầu.
        </p>

        <div className="mt-8 sm:mt-10 w-full max-w-4xl aspect-[16/9] relative rounded-3xl overflow-hidden">
          <Image
            src="/assets/images/hero.webp"
            alt="Desk Buddy thân máy ngang bo góc mặt kính đen khói trên nền studio"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 960px"
            className="object-cover object-center"
          />
        </div>

        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-4 rounded-full bg-white/10 backdrop-blur-md border border-white/15 pl-6 pr-2 py-2">
          <span className="text-[14px] sm:text-[15px] text-zinc-200 tabular-nums">
            Từ 449.000₫ · Sáu sắc màu độc bản
          </span>
          <a
            href="#editions"
            className="inline-flex items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#1982EC] text-white px-5 py-2 text-[14px] font-semibold transition-colors"
          >
            Chọn phiên bản
          </a>
        </div>
      </div>
    </section>
  );
}
