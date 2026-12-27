import React, { useState } from "react";
import { motion } from "motion/react";
import { Copy, Check, ChevronDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { Language } from "../types";
import { contractReviewContent } from "../contractReviewContent";
import vardaContractReviewImage from "../assets/images/varda-contract-review.png";
import vardaContractReview640 from "../assets/images/optimized/varda-contract-review-640w.webp";
import vardaContractReview1122 from "../assets/images/optimized/varda-contract-review-1122w.webp";

interface ContractReviewPageProps {
  lang: Language;
  onNavigateHome?: (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => void;
}

const stripSectionNum = (label: string) => label.replace(/^\d+\s*\/\s*/, "");

export default function ContractReviewPage({ lang, onNavigateHome }: ContractReviewPageProps) {
  const c = contractReviewContent[lang];
  const [copiedSource, setCopiedSource] = useState<"hero" | "contact" | null>(null);
  const [openFaqIndices, setOpenFaqIndices] = useState<Record<number, boolean>>({ 0: true });

  const handleCopyEmail = async (source: "hero" | "contact") => {
    const email = c.hero.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = email;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopiedSource(source);
      setTimeout(() => {
        setCopiedSource((prev) => (prev === source ? null : prev));
      }, 2000);
    } catch {
      setCopiedSource(null);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <div className="relative">
      {/* =========================================================================
          SECTION 01 — HERO (Offer, Entry Price & Contact Immediately Visible)
          ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        aria-labelledby="contract-review-heading"
        className="scroll-mt-24 bg-paper-light pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-paper-light border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Service Proposition, Integrated Entry Fee & Contact */}
          <div className="flex flex-col lg:pr-2 xl:pr-6">
            {c.hero.breadcrumb && (
              <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.14em] text-[#63636B]">
                <a
                  href={lang === "EN" ? "/en/" : "/"}
                  onClick={(e) => onNavigateHome?.(e, "#home")}
                  className="hover:text-charcoal transition-colors"
                >
                  {c.hero.breadcrumb.homeLabel}
                </a>
                <span aria-hidden="true">/</span>
                <span className="text-[#8F5E27] font-medium">
                  {c.hero.breadcrumb.currentLabel}
                </span>
              </nav>
            )}

            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {c.hero.label}
            </p>

            <h1
              id="contract-review-heading"
              className="mt-4 sm:mt-5 font-serif text-[2.375rem] sm:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] font-normal text-charcoal leading-[1.06] tracking-[-0.02em] text-balance"
            >
              {c.hero.headingLines[0]}
              <br />
              {c.hero.headingLines[1]}
            </h1>

            <p className="mt-4 font-serif italic text-[1.35rem] sm:text-[1.6rem] lg:text-[1.75rem] text-charcoal/85 font-normal leading-[1.3]">
              {c.hero.subheading}
            </p>

            <div className="mt-6 space-y-3.5 font-sans text-[15px] sm:text-[16px] text-[#3A3A40] leading-[1.66] max-w-[52ch]">
              <p>{c.hero.body[0]}</p>
              <p>{c.hero.body[1]}</p>
              <p className="text-charcoal font-medium">{c.hero.body[2]}</p>
            </div>

            {/* Integrated Commercial Strip: Entry Fee + Direct Contact */}
            <div className="mt-8 pt-6 border-t border-charcoal/15 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 sm:gap-10 items-start">
              <div className="space-y-1.5">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F5E27] block">
                  {c.hero.feeLabel}
                </span>
                <p className="font-serif text-[1.5rem] sm:text-[1.75rem] font-normal text-charcoal leading-tight whitespace-nowrap">
                  {c.hero.feeValue}
                </p>
              </div>

              <div className="sm:border-l sm:border-charcoal/12 sm:pl-10 space-y-1.5">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F5E27] block">
                  {c.hero.contactLabel}
                </span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={`mailto:${c.hero.email}`}
                    className="group inline-flex items-baseline gap-1.5 font-serif text-[1.375rem] sm:text-[1.55rem] font-normal text-charcoal hover:text-[#8F5E27] border-b border-charcoal/35 hover:border-[#8F5E27] pb-0.5 transition-colors select-all break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                  >
                    <span>{c.hero.email}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 translate-y-0.5 text-charcoal/50 group-hover:text-[#8F5E27] transition-colors" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyEmail("hero")}
                    aria-label={c.hero.copyAriaLabel}
                    className="inline-flex items-center gap-1.5 border border-charcoal/20 hover:border-[#8F5E27] bg-transparent hover:bg-white px-2.5 py-1.5 min-h-[34px] font-sans text-[11px] uppercase tracking-[0.12em] font-medium text-[#525259] hover:text-[#8F5E27] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                  >
                    {copiedSource === "hero" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8F5E27]" aria-hidden="true" />
                        <span>{c.hero.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{c.hero.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {c.hero.trustLine && (
              <p className="mt-6 pt-4 border-t border-charcoal/10 font-sans text-[11.5px] uppercase tracking-[0.12em] text-[#525259]">
                {c.hero.trustLine}
              </p>
            )}
          </div>

          {/* Right Column: Unframed Profile Portrait (gazing left toward offer & fee) */}
          <div className="w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[440px] xl:max-w-[460px] lg:ml-auto mx-auto lg:mx-0">
            <div className="w-full aspect-[4/5] bg-[#EAE6DE] overflow-hidden">
              <picture className="block w-full h-full">
                <source
                  type="image/webp"
                  srcSet={`${vardaContractReview640} 640w, ${vardaContractReview1122} 1122w`}
                  sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 420px, (max-width: 1279px) 440px, 460px"
                />
                <img
                  src={vardaContractReviewImage}
                  alt={
                    lang === "DE"
                      ? "Dr. Konstantin Filbinger prüft ein Dokument"
                      : "Dr Konstantin Filbinger reviewing a document"
                  }
                  width={1122}
                  height={1402}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-[50%_18%] block"
                  referrerPolicy="no-referrer"
                />
              </picture>
            </div>
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
          SECTION 02 — APPROACH / BERATUNGSANSATZ
          ========================================================================= */}
      <section
        id="beratungsansatz"
        aria-labelledby="beratungsansatz-heading"
        className="scroll-mt-24 py-16 md:py-22 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-white border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {stripSectionNum(c.approach.label)}
            </p>
            <h2
              id="beratungsansatz-heading"
              className="font-serif text-[2rem] sm:text-[2.5rem] lg:text-[2.875rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.12] text-balance"
            >
              {c.approach.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.72] max-w-[58ch] lg:pt-7">
            {c.approach.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <p className="pt-5 border-t border-charcoal/12 font-serif text-[1.25rem] sm:text-[1.4rem] text-charcoal leading-[1.45] font-normal">
              {c.approach.closingStatement}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03 — SCOPE / LEISTUNGSUMFANG
          ========================================================================= */}
      <section
        id="leistungsumfang"
        aria-labelledby="leistungsumfang-heading"
        className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-paper-light border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]"
        />

        <div className="space-y-4 mb-12 md:mb-14 max-w-3xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
            {stripSectionNum(c.scope.label)}
          </p>
          <h2
            id="leistungsumfang-heading"
            className="font-serif text-[2rem] sm:text-[2.625rem] lg:text-[3rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1]"
          >
            {c.scope.heading}
          </h2>
          <p className="font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.68] max-w-[60ch]">
            {c.scope.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-10 md:gap-y-12 items-stretch">
          {c.scope.items.map((item) => (
            <article
              key={item.num}
              className="border-t border-charcoal/18 pt-6 space-y-3"
            >
              <span className="font-sans text-[11px] font-medium text-[#8F5E27] tracking-[0.14em] uppercase block">
                {item.num}
              </span>
              <h3 className="font-serif text-[1.5rem] sm:text-[1.75rem] font-normal text-charcoal leading-[1.2]">
                {item.title}
              </h3>
              <p className="font-sans text-[15px] sm:text-[15.5px] text-[#3A3A40] leading-[1.68] max-w-[48ch]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 04 — TYPES OF CONTRACTS / VERTRAGSARTEN
          ========================================================================= */}
      <section
        id="vertragsarten"
        aria-labelledby="vertragsarten-heading"
        className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-white border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {stripSectionNum(c.contractTypes.label)}
            </p>
            <h2
              id="vertragsarten-heading"
              className="font-serif text-[2rem] sm:text-[2.5rem] lg:text-[2.875rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.12] text-balance"
            >
              {c.contractTypes.heading}
            </h2>
            <p className="font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.68] max-w-[46ch]">
              {c.contractTypes.intro}
            </p>
            <p className="font-sans text-[14.5px] text-[#525259] leading-[1.65] pt-4 border-t border-charcoal/12 max-w-[46ch]">
              {c.contractTypes.closing}
            </p>
          </div>

          <div className="lg:col-span-7 lg:pt-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 border-t border-charcoal/18">
              {c.contractTypes.categories.map((category) => (
                <li
                  key={category}
                  className="py-4 pr-6 border-b border-charcoal/12 font-serif text-[1.175rem] sm:text-[1.25rem] text-charcoal font-normal leading-snug"
                >
                  {category}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05 — FEES / HONORAR
          ========================================================================= */}
      <section
        id="honorar"
        aria-labelledby="honorar-heading"
        className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-paper-light border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]"
        />

        <div className="space-y-4 mb-12 md:mb-14 max-w-3xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
            {stripSectionNum(c.fees.label)}
          </p>
          <h2
            id="honorar-heading"
            className="font-serif text-[2rem] sm:text-[2.625rem] lg:text-[3rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1]"
          >
            {c.fees.heading}
          </h2>
          <p className="font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.68] max-w-[58ch]">
            {c.fees.intro}
          </p>
        </div>

        <div className="border-t border-charcoal/20 divide-y divide-charcoal/15">
          {c.fees.tiers.map((tier) => (
            <div
              key={tier.code}
              className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-baseline"
            >
              <div className="lg:col-span-8 space-y-2.5">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F5E27] block">
                  {tier.code}
                </span>
                <h3 className="font-serif text-[1.5rem] sm:text-[1.875rem] font-normal text-charcoal leading-snug">
                  {tier.title}
                </h3>
                <p className="font-sans text-[15px] sm:text-[16px] text-[#3A3A40] leading-[1.68] max-w-[58ch] pt-1">
                  {tier.description}
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <p className="font-serif text-[1.75rem] sm:text-[2.125rem] font-normal text-charcoal tracking-[-0.015em] whitespace-nowrap">
                  {tier.fee}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-7 border-t border-charcoal/15">
          <p className="font-sans text-[14.5px] sm:text-[15px] text-[#525259] leading-[1.68] max-w-[66ch]">
            {c.fees.closing}
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06 — PROCESS / ABLAUF
          ========================================================================= */}
      <section
        id="ablauf"
        aria-labelledby="ablauf-heading"
        className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-white border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]"
        />

        <div className="space-y-4 mb-12 md:mb-14 max-w-3xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
            {stripSectionNum(c.process.label)}
          </p>
          <h2
            id="ablauf-heading"
            className="font-serif text-[2rem] sm:text-[2.625rem] lg:text-[3rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1]"
          >
            {c.process.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-10 gap-y-10 items-stretch">
          {c.process.steps.map((step) => (
            <div
              key={step.num}
              className="border-t border-charcoal/18 pt-6 space-y-3"
            >
              <span className="font-sans text-[11px] font-medium text-[#8F5E27] tracking-[0.14em] uppercase block">
                {step.num}
              </span>
              <h3 className="font-serif text-[1.35rem] sm:text-[1.45rem] font-normal text-charcoal leading-[1.24]">
                {step.title}
              </h3>
              <p className="font-sans text-[14.5px] sm:text-[15px] text-[#3A3A40] leading-[1.64]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 07 — YOUR LAWYER / IHR ANSPRECHPARTNER (Typography-Led, No Duplicate Photo)
          ========================================================================= */}
      <section
        id="ansprechpartner"
        aria-labelledby="ansprechpartner-heading"
        className="scroll-mt-24 py-16 md:py-22 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-paper-light border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {stripSectionNum(c.partner.label)}
            </p>
            <h2
              id="ansprechpartner-heading"
              className="font-serif text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.12] text-balance"
            >
              {c.partner.heading}
            </h2>
            <div className="pt-4 border-t border-charcoal/12 space-y-1">
              <p className="font-serif text-[1.25rem] font-normal text-charcoal">
                {c.partner.name}
              </p>
              <p className="font-sans text-[12px] uppercase tracking-[0.12em] text-[#525259]">
                {c.partner.role} · {c.partner.locationLabel}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.72] max-w-[58ch] lg:pt-7">
            {c.partner.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="pt-5 border-t border-charcoal/12">
              <a
                href={c.partner.profileLinkHref}
                onClick={(e) => onNavigateHome?.(e, "#konstantin")}
                className="group inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-[0.14em] font-medium text-charcoal hover:text-[#8F5E27] border-b border-charcoal/30 hover:border-[#8F5E27] pb-1 transition-colors"
              >
                <span>{c.partner.profileLinkLabel.replace(/\s*→\s*$/, "")}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 08 — FAQ / HÄUFIGE FRAGEN (Accessible Disclosure, All in DOM)
          ========================================================================= */}
      <section
        id="haeufige-fragen"
        aria-labelledby="faq-heading"
        className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-white border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {stripSectionNum(c.faq.label)}
            </p>
            <h2
              id="faq-heading"
              className="font-serif text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.12] text-balance"
            >
              {c.faq.heading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-charcoal/18 divide-y divide-charcoal/12 border-b border-b-charcoal/18">
              {c.faq.items.map((item, idx) => {
                const isOpen = Boolean(openFaqIndices[idx]);
                const buttonId = `contract-review-faq-btn-${idx}`;
                const panelId = `contract-review-faq-panel-${idx}`;

                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(idx)}
                        className="w-full py-5 sm:py-6 flex items-start justify-between gap-6 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                      >
                        <span className="font-serif text-[1.15rem] sm:text-[1.275rem] font-normal text-charcoal group-hover:text-[#8F5E27] transition-colors leading-snug">
                          {item.question}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 text-[#63636B] group-hover:text-[#8F5E27] shrink-0 mt-1.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#8F5E27]" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-6 pr-2 sm:pr-8"
                    >
                      <p className="font-sans text-[15px] sm:text-[15.5px] text-[#3A3A40] leading-[1.72] max-w-[64ch]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 09 — FINAL CONTACT / KONTAKT
          ========================================================================= */}
      <section
        id="vertragspruefung-kontakt"
        aria-labelledby="vertragspruefung-kontakt-heading"
        className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-paper-light [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {stripSectionNum(c.contact.label)}
            </p>
            <h2
              id="vertragspruefung-kontakt-heading"
              className="font-serif text-[2rem] sm:text-[2.625rem] lg:text-[3rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1] text-balance"
            >
              {c.contact.heading}
            </h2>
            <p className="font-serif italic text-[1.35rem] sm:text-[1.6rem] text-charcoal/85 font-normal leading-[1.3]">
              {c.contact.subheading}
            </p>
            <p className="font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.7] max-w-[54ch] pt-2">
              {c.contact.body}
            </p>
            <p className="font-sans text-[14px] sm:text-[14.5px] text-[#525259] leading-[1.65] max-w-[54ch] pt-4 border-t border-charcoal/12">
              {c.contact.closingNote}
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-charcoal/12 lg:pl-10 xl:pl-14 space-y-8 lg:pt-7">
            <div className="space-y-1">
              <p className="font-serif text-[1.35rem] font-normal text-charcoal">
                {c.contact.name}
              </p>
              <p className="font-sans text-[12px] uppercase tracking-[0.12em] text-[#525259]">
                {c.contact.role}
              </p>
            </div>

            <div className="pt-6 border-t border-charcoal/12 space-y-3">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F5E27] block">
                {c.contact.emailLabel}
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
                <a
                  href={`mailto:${c.contact.email}`}
                  className="group inline-flex items-baseline gap-2 font-serif text-[1.6rem] sm:text-[1.9rem] font-normal text-charcoal hover:text-[#8F5E27] border-b border-charcoal/40 hover:border-[#8F5E27] pb-0.5 transition-colors select-all break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                >
                  <span>{c.contact.email}</span>
                  <ArrowUpRight className="h-4.5 w-4.5 shrink-0 translate-y-0.5 text-charcoal/50 group-hover:text-[#8F5E27] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyEmail("contact")}
                  aria-label={c.hero.copyAriaLabel}
                  className="inline-flex items-center gap-1.5 border border-charcoal/20 hover:border-[#8F5E27] bg-transparent hover:bg-white px-2.5 py-1.5 min-h-[34px] font-sans text-[11px] uppercase tracking-[0.12em] font-medium text-[#525259] hover:text-[#8F5E27] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                >
                  {copiedSource === "contact" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8F5E27]" aria-hidden="true" />
                      <span>{c.hero.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{c.hero.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-charcoal/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#63636B] block">
                  {c.contact.phoneLabel}
                </span>
                <a
                  href={c.contact.phoneHref}
                  className="inline-flex items-baseline font-sans text-[15.5px] font-medium text-charcoal hover:text-[#8F5E27] border-b border-charcoal/25 hover:border-[#8F5E27] pb-0.5 transition-colors tabular-nums whitespace-nowrap min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                >
                  {c.contact.phoneDisplay}
                </a>
              </div>

              <div className="space-y-1.5">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#63636B] block">
                  {c.contact.whatsappLabel}
                </span>
                <a
                  href={c.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-baseline gap-1.5 font-sans text-[15.5px] font-medium text-charcoal hover:text-[#8F5E27] border-b border-charcoal/25 hover:border-[#8F5E27] pb-0.5 transition-colors tabular-nums whitespace-nowrap min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                >
                  <span>{c.contact.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-charcoal/45 group-hover:text-[#8F5E27] transition-colors" aria-hidden="true" />
                </a>
                <p className="font-sans text-[12px] leading-[1.55] text-[#525259] pt-1 max-w-[36ch]">
                  {c.contact.whatsappNotice}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-charcoal/12 space-y-1.5">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#63636B] block">
                {c.contact.addressLabel}
              </span>
              <address className="not-italic font-sans text-[15.5px] text-charcoal/90 leading-[1.6]">
                {c.contact.addressLines[0]}
                <br />
                {c.contact.addressLines[1]}
              </address>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
