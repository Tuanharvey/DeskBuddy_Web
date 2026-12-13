"use client";

import Image from "next/image";
import { MAGNETIC_ACCESSORIES } from "@/lib/showcase-data";

interface AccessoriesSectionProps {
  onAddToCart: () => void;
}

export function AccessoriesSection({ onAddToCart }: AccessoriesSectionProps) {
  return (
    <section id="accessories" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col gap-10 sm:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="text-[13px] font-semibold text-[#0071E3]">
              Phụ kiện nam châm Neodim 5×2 mm
            </span>
            <h2 className="text-[30px] sm:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
              Gì cũng tuyệt hơn khi phối hợp.
            </h2>
          </div>
          <p className="text-[15px] text-[#6E6E73] max-w-md">
            Gắn khít lên cạnh đỉnh hoặc mặt kính thân máy ngang bằng lực hút nam châm ẩn tinh tế.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {MAGNETIC_ACCESSORIES.map((acc) => (
            <article
              key={acc.id}
              className="h-full rounded-[24px] bg-white p-5 flex flex-col justify-between gap-4 border border-zinc-200/60"
            >
              <div className="flex flex-col gap-3.5">
                <div className="aspect-[16/9] relative rounded-2xl bg-[#F5F5F7] overflow-hidden">
                  <Image
                    src={acc.imageSrc}
                    alt={acc.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[17px] font-bold text-[#1D1D1F]">
                    {acc.name}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold tabular-nums ${acc.tintClass}`}
                  >
                    {acc.priceLabel}
                  </span>
                </div>
                <p className="text-[14px] leading-relaxed text-[#6E6E73] text-pretty">
                  {acc.description}
                </p>
              </div>

              <button
                type="button"
                onClick={onAddToCart}
                className="w-full rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] py-2.5 text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Thêm phụ kiện
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
