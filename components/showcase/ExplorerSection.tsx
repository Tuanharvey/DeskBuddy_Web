"use client";

import { useRef, useState } from "react";
import {
  EDITIONS,
  HARDWARE_SPEC_PILLS,
  type EditionId,
  type EditionSpec,
} from "@/lib/showcase-data";

interface ExplorerSectionProps {
  selectedEditionId: EditionId;
  onSelectEdition: (id: EditionId) => void;
}

function EditionDefaultSmileSvg({ edition }: { edition: EditionSpec }) {
  const stroke = edition.primaryHex;

  if (edition.id === "mizu") {
    return (
      <svg viewBox="0 0 180 80" className="w-40 sm:w-48 h-20" aria-label="Nét cười Mizu">
        <path
          d="M28 46 Q46 18 64 46"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M78 52 Q90 64 102 52"
          fill="none"
          stroke={stroke}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M116 46 Q134 18 152 46"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (edition.id === "sora") {
    return (
      <svg viewBox="0 0 180 80" className="w-40 sm:w-48 h-20" aria-label="Nét cười Sora">
        <path
          d="M28 48 Q46 18 64 44"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M116 44 Q134 18 152 48"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (edition.id === "matcha") {
    return (
      <svg viewBox="0 0 180 80" className="w-40 sm:w-48 h-20" aria-label="Nét cười Matcha">
        <ellipse cx="48" cy="40" rx="11" ry="16" fill={stroke} />
        <ellipse cx="132" cy="40" rx="11" ry="16" fill={stroke} />
      </svg>
    );
  }

  if (edition.id === "yuzu") {
    return (
      <svg viewBox="0 0 180 80" className="w-40 sm:w-48 h-20" aria-label="Nét cười Yuzu">
        <path
          d="M28 48 L46 24 L64 48"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M116 48 L134 24 L152 48"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (edition.id === "sakura") {
    return (
      <svg viewBox="0 0 180 80" className="w-40 sm:w-48 h-20" aria-label="Nét cười Sakura">
        <path
          d="M28 46 Q46 22 64 40"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M116 40 Q134 22 152 46"
          fill="none"
          stroke={stroke}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 80" className="w-40 sm:w-48 h-20" aria-label="Nét cười Kuro">
      <line
        x1="26"
        y1="40"
        x2="66"
        y2="40"
        stroke={stroke}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <line
        x1="114"
        y1="40"
        x2="154"
        y2="40"
        stroke={stroke}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PREVIEW_TABS = [
  { id: 0, label: "Nét cười mặc định" },
  { id: 1, label: "Vòng tập trung" },
  { id: 2, label: "Lời nhắn ngang" },
] as const;

export function ExplorerSection({
  selectedEditionId,
  onSelectEdition,
}: ExplorerSectionProps) {
  const [activeSpecId, setActiveSpecId] = useState(HARDWARE_SPEC_PILLS[0].id);
  const [previewScreen, setPreviewScreen] = useState<0 | 1 | 2>(0);
  const dragStartX = useRef<number | null>(null);

  const activeEdition =
    EDITIONS.find((e) => e.id === selectedEditionId) ?? EDITIONS[0];
  const activeSpec =
    HARDWARE_SPEC_PILLS.find((s) => s.id === activeSpecId) ?? HARDWARE_SPEC_PILLS[0];

  const cyclePreview = (dir: 1 | -1) => {
    setPreviewScreen((prev) => (((prev + dir + 3) % 3) as 0 | 1 | 2));
  };

  const handleTouchPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartX.current = e.clientX;
  };

  const handleTouchPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartX.current === null) {
      cyclePreview(1);
      return;
    }
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) >= 20) {
      cyclePreview(delta < 0 ? 1 : -1);
    } else {
      cyclePreview(1);
    }
  };

  return (
    <section id="explorer" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col gap-10">
        <div className="max-w-2xl space-y-2">
          <span className="text-[13px] font-semibold text-[#0071E3]">
            Trải nghiệm trực quan
          </span>
          <h2 className="text-[30px] sm:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
            Tuyệt tác nhỏ gọn trên bàn học.
          </h2>
        </div>

        <div className="rounded-[32px] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_2px_24px_rgba(0,0,0,0.04)] border border-zinc-200/70 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Hardware Spec Pills */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {HARDWARE_SPEC_PILLS.map((spec) => {
              const active = spec.id === activeSpecId;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setActiveSpecId(spec.id)}
                  className={`w-full text-left rounded-2xl px-5 py-3.5 text-[14px] font-semibold transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? "bg-[#1D1D1F] text-white"
                      : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#EAEAEF]"
                  }`}
                >
                  <span>{spec.label}</span>
                  <span
                    className={`text-[12px] ${active ? "text-zinc-300" : "text-[#6E6E73]"}`}
                    aria-hidden="true"
                  >
                    {active ? "•" : "+"}
                  </span>
                </button>
              );
            })}

            <p className="pt-3 px-1 text-[14px] leading-relaxed text-[#6E6E73] text-pretty">
              {activeSpec.caption}
            </p>
          </div>

          {/* Right: View-Only Landscape Pill-Rectangle Digital Twin (16:9) */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center gap-6">
            <div className="w-full max-w-[440px] flex flex-col items-center">
              {/* Flush 48-52mm Top Touch Bar */}
              <button
                type="button"
                onPointerDown={handleTouchPointerDown}
                onPointerUp={handleTouchPointerUp}
                aria-label="Vuốt hoặc chạm thanh cảm ứng đỉnh đầu để lướt xem tính năng"
                className="mb-2.5 w-44 sm:w-52 h-6 rounded-full bg-[#1D1D1F] text-white text-[11px] font-medium flex items-center justify-center gap-2 shadow-sm hover:bg-black transition-colors cursor-grab active:cursor-grabbing select-none touch-pan-y"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: activeEdition.primaryHex }}
                  aria-hidden="true"
                />
                <span>Vuốt thanh cảm ứng đỉnh</span>
              </button>

              {/* Pill-Rectangle Matte Shell (R = 14-16mm scaled) */}
              <div
                className="w-full rounded-[36px] p-4 sm:p-5 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.28)] border border-black/10 transition-colors duration-300"
                style={{ backgroundColor: activeEdition.shellHex }}
              >
                {/* Smoked Black Glass 16:9 Screen with Concentric Safe Area */}
                <div className="w-full aspect-[16/9] rounded-[24px] bg-[#000000] p-5 sm:p-6 flex items-center justify-center relative overflow-hidden ring-1 ring-white/10">
                  {previewScreen === 0 && (
                    <div className="flex flex-col items-center justify-center gap-2">
                      <EditionDefaultSmileSvg edition={activeEdition} />
                    </div>
                  )}

                  {previewScreen === 1 && (
                    <div className="w-full h-full flex items-center justify-between gap-4 px-2 sm:px-4">
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
                        <svg
                          viewBox="0 0 120 120"
                          className="w-full h-full -rotate-90"
                          aria-hidden="true"
                        >
                          <circle
                            cx="60"
                            cy="60"
                            r="48"
                            fill="none"
                            stroke="#1E2024"
                            strokeWidth="10"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="48"
                            fill="none"
                            stroke={activeEdition.primaryHex}
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray="301.6"
                            strokeDashoffset="72"
                          />
                        </svg>
                        <span className="absolute text-[22px] sm:text-[26px] font-bold text-white tabular-nums tracking-tight">
                          24:18
                        </span>
                      </div>
                      <div className="flex flex-col items-start gap-1 text-left">
                        <span
                          className="text-[12px] font-semibold"
                          style={{ color: activeEdition.primaryHex }}
                        >
                          Smart Focus · 25p
                        </span>
                        <span className="text-[17px] sm:text-[20px] font-bold text-white leading-snug">
                          Deep Work
                        </span>
                        <span className="text-[12px] text-zinc-400">
                          Chạm cạnh trên để tạm dừng
                        </span>
                      </div>
                    </div>
                  )}

                  {previewScreen === 2 && (
                    <div className="w-full flex items-center justify-center gap-3.5 px-3 text-left">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: activeEdition.primaryHex }}
                        aria-hidden="true"
                      />
                      <p className="text-[18px] sm:text-[21px] font-semibold text-white text-balance leading-snug">
                        Nhớ uống nước nhé!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 6 Color Dots + View-Only Mode Pills */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="flex items-center gap-2.5" role="group" aria-label="Chọn màu xem thử">
                  {EDITIONS.map((ed) => {
                    const selected = ed.id === activeEdition.id;
                    return (
                      <button
                        key={ed.id}
                        type="button"
                        onClick={() => onSelectEdition(ed.id)}
                        aria-label={`Xem thử phiên bản ${ed.name}`}
                        className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                          selected
                            ? "ring-2 ring-offset-2 ring-[#1D1D1F] scale-110"
                            : "hover:scale-105 opacity-85"
                        }`}
                        style={{ backgroundColor: ed.primaryHex }}
                      />
                    );
                  })}
                </div>
                <span className="text-[13px] font-medium text-[#6E6E73]">
                  {activeEdition.name} ({activeEdition.subtitle})
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Chế độ xem thử trên màn hình ngang"
                className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] p-1"
              >
                {PREVIEW_TABS.map((tab) => {
                  const active = previewScreen === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setPreviewScreen(tab.id)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-white text-[#1D1D1F] shadow-xs"
                          : "text-[#6E6E73] hover:text-[#1D1D1F]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
