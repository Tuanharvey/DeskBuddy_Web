import Image from "next/image";
import { HIGHLIGHTS } from "@/lib/showcase-data";

export function HighlightsSection() {
  const [primary, ...secondary] = HIGHLIGHTS;

  return (
    <section id="highlights" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col gap-10 sm:gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[13px] font-semibold text-[#0071E3]">
              Thiết kế công nghiệp mới
            </span>
            <h2 className="text-[30px] sm:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
              Các điểm nổi bật.
            </h2>
          </div>
          <a
            href="#explorer"
            className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#0071E3] hover:underline shrink-0"
          >
            <span>Khám phá phần cứng</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Wide Lead Highlight Card */}
        <article className="rounded-[28px] bg-[#F5F5F7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 aspect-[16/9] relative w-full bg-[#0B0D10]">
            <Image
              src={primary.imageSrc}
              alt={primary.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 680px"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col gap-3">
            <span className={`text-[13px] font-semibold ${primary.tagColorClass}`}>
              {primary.tag}
            </span>
            <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#1D1D1F] leading-snug text-balance">
              {primary.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#6E6E73] text-pretty">
              {primary.description}
            </p>
          </div>
        </article>

        {/* Two Balanced Landscape Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {secondary.map((item) => (
            <article
              key={item.id}
              className="rounded-[28px] bg-[#F5F5F7] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] relative w-full bg-[#0B0D10]">
                <Image
                  src={item.imageSrc}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <div className="p-7 sm:p-8 flex flex-col gap-2.5">
                <span className={`text-[13px] font-semibold ${item.tagColorClass}`}>
                  {item.tag}
                </span>
                <h3 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#1D1D1F] leading-snug text-balance">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#6E6E73] text-pretty">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
