"use client";

import Image from "next/image";
import { EDITIONS, type EditionId } from "@/lib/showcase-data";

interface EditionsGridSectionProps {
  selectedEditionId: EditionId;
  onSelectEdition: (id: EditionId) => void;
  onAddToCart: () => void;
}

export function EditionsGridSection({
  selectedEditionId,
  onSelectEdition,
  onAddToCart,
}: EditionsGridSectionProps) {
  return (
    <section id="editions" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col gap-10 sm:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="text-[13px] font-semibold text-[#0071E3]">
              Bộ sưu tập 6 phiên bản
            </span>
            <h2 className="text-[30px] sm:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
              Chọn sắc màu đồng hành cùng góc bàn của bạn.
            </h2>
          </div>
          <span className="font-mono text-[13px] text-[#6E6E73] tabular-nums">
            449.000₫ / bộ
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {EDITIONS.map((ed) => {
            const active = ed.id === selectedEditionId;
            return (
              <article
                key={ed.id}
                onClick={() => onSelectEdition(ed.id)}
                className={`h-full rounded-[24px] bg-[#F5F5F7] p-6 flex flex-col justify-between gap-5 cursor-pointer transition-all ${
                  active ? "ring-2 ring-[#0071E3] bg-white shadow-sm" : "hover:bg-[#EFEFF3]"
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full inline-block shrink-0"
                        style={{ backgroundColor: ed.primaryHex }}
                        aria-hidden="true"
                      />
                      <h3 className="text-[19px] font-bold text-[#1D1D1F]">
                        {ed.name}
                      </h3>
                    </div>
                    <span className="text-[12px] font-medium text-[#6E6E73]">
                      {ed.subtitle}
                    </span>
                  </div>

                  <div className="aspect-[16/9] rounded-2xl bg-[#F5F5F7] overflow-hidden relative">
                    <Image
                      src={ed.imageSrc}
                      alt={ed.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-cover"
                    />
                  </div>

                  <p className="text-[14px] leading-relaxed text-[#6E6E73] text-pretty">
                    <strong className="font-semibold text-[#1D1D1F]">
                      {ed.motifVi}
                    </strong>{" "}
                    {ed.eyeStyleVi}
                  </p>
                </div>

                <footer className="pt-1 flex items-center justify-between gap-3">
                  <span className="text-[16px] font-semibold text-[#1D1D1F] tabular-nums">
                    {ed.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectEdition(ed.id);
                      onAddToCart();
                    }}
                    className="rounded-full bg-[#0071E3] hover:bg-[#0059B5] text-white px-5 py-2 text-[13px] font-semibold transition-colors cursor-pointer"
                  >
                    Chọn mua
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
