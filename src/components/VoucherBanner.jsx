import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Gift } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const GIFT_IMAGE =
  "https://media.base44.com/images/public/6aa28dd575421cdcca35083c/bca36ab5d_generated_image.png";

export default function VoucherBanner() {
  const { t, localizePath } = useLanguage();

  return (
    <section
      aria-label={t("voucher_banner_title")}
      className="relative overflow-hidden bg-gradient-to-r from-[#22394C] via-[#33506A] to-[#476480] pt-16 sm:pt-20"
    >
      {/* Soft gold light accents */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9B978]/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D9B978]/45 to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#D9B978]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 -top-10 h-56 w-56 rounded-full bg-[#D9B978]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-4 py-6 sm:grid-cols-[auto_1fr] sm:gap-6 lg:grid-cols-[auto_1fr_auto] lg:py-7">
          {/* Gift box with golden ribbon + branded voucher on an ivory tile */}
          <div className="mx-auto flex items-center justify-center gap-3 rounded-2xl border border-[#D9B978]/35 bg-[#FBF7EF] px-4 py-3 shadow-[0_10px_28px_rgba(8,18,28,0.28)] sm:mx-0 sm:justify-start">
            <img
              src={GIFT_IMAGE}
              alt={t("voucher_banner_alt")}
              className="h-16 w-auto object-contain mix-blend-multiply lg:h-20"
              loading="lazy"
              decoding="async"
            />
            <div className="hidden h-[86px] w-[104px] rotate-[-7deg] flex-col items-center justify-center gap-1 rounded-[5px] border border-[#B08D4F]/50 bg-white px-2 text-center shadow-[0_6px_16px_rgba(90,70,40,0.18)] sm:flex">
              <Gift size={13} className="text-[#B08D4F]" />
              <span className="text-[7px] font-semibold tracking-[0.12em] text-[#8A6A33]">THE FACE®</span>
              <span className="text-[6px] leading-tight tracking-[0.04em] text-[#8A6A33]/85">
                Denise Claire Gadient
              </span>
              <span className="text-[5.5px] tracking-[0.18em] text-[#8A6A33]/70">ZÜRICH</span>
            </div>
          </div>

          {/* Message */}
          <div className="text-center sm:text-left lg:text-center">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#D9B978]/45 bg-[#D9B978]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EBD9B4]">
              <Gift size={11} className="shrink-0" />
              {t("voucher_banner_eyebrow")}
            </span>
            <h2 className="font-heading text-[23px] font-medium leading-tight tracking-[-0.01em] text-[#FAF6EE] sm:text-[26px]">
              {t("voucher_banner_title")}
            </h2>
            <p className="mt-1.5 font-body text-[13px] leading-relaxed text-[#EDF2F6]/75 sm:text-sm">
              {t("voucher_banner_desc")}
            </p>
          </div>

          {/* Call to action */}
          <div className="flex justify-center sm:col-span-2 lg:col-span-1 lg:justify-end">
            <Link
              to={localizePath("/treatcards")}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FBF7EF] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#22394C] shadow-[0_6px_20px_rgba(8,18,28,0.32)] ring-1 ring-[#D9B978]/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_26px_rgba(8,18,28,0.38)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B978] focus-visible:ring-offset-2 focus-visible:ring-offset-[#33506A] sm:w-auto"
            >
              {t("voucher_banner_cta")}
              <ArrowRight
                size={16}
                className="text-[#A9823F] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}