"use client";

interface NavbarProps {
  cartCount: number;
  activePrimaryHex: string;
}

export function Navbar({ cartCount, activePrimaryHex }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-zinc-200/80">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-[#1D1D1F] font-semibold tracking-tight text-[15px] shrink-0"
        >
          <span
            className="w-2.5 h-2.5 rounded-full inline-block transition-colors duration-200"
            style={{ backgroundColor: activePrimaryHex }}
            aria-hidden="true"
          />
          <span>Desk Buddy</span>
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#6E6E73]"
        >
          <a href="#highlights" className="hover:text-[#1D1D1F] transition-colors">
            Điểm nổi bật
          </a>
          <a href="#explorer" className="hover:text-[#1D1D1F] transition-colors">
            Thiết kế
          </a>
          <a href="#editions" className="hover:text-[#1D1D1F] transition-colors">
            Phiên bản
          </a>
          <a href="#accessories" className="hover:text-[#1D1D1F] transition-colors">
            Phụ kiện
          </a>
          <a href="#unboxing" className="hover:text-[#1D1D1F] transition-colors">
            Mở hộp
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            aria-live="polite"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] tabular-nums"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>Giỏ hàng ({cartCount})</span>
          </div>
          <a
            href="#editions"
            className="inline-flex items-center justify-center rounded-full bg-[#0071E3] hover:bg-[#0059B5] text-white px-4 py-1.5 text-[12px] font-semibold transition-colors"
          >
            Chọn mua
          </a>
        </div>
      </div>
    </header>
  );
}
