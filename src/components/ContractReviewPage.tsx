import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Copy, Check, ChevronDown, MapPin } from "lucide-react";
import { Language } from "../types";
import { contractReviewContent } from "../contractReviewContent";
import konstiClarity from "../assets/images/konsticlarity.png";

interface ContractReviewPageProps {
  lang: Language;
  onNavigateHome?: (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => void;
}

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
          SECTION 01 — HERO
          ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        aria-labelledby="contract-review-heading"
        className="py-12 md:py-20 border-b border-charcoal/10 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Breadcrumb (EN), Editorial Label, Heading, Subheading, Body */}
          <div className="lg:col-span-7 space-y-6">
            {c.hero.breadcrumb && (
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-charcoal/40">
                <a
                  href={lang === "EN" ? "/en/" : "/"}
                  onClick={(e) => onNavigateHome?.(e, "#home")}
                  className="hover:text-charcoal transition-colors"
                >
                  {c.hero.breadcrumb.homeLabel}
                </a>
                <span>/</span>
                <span className="text-[#C0823E] font-semibold">
                  {c.hero.breadcrumb.currentLabel}
                </span>
              </div>
            )}

            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C0823E] uppercase font-bold">
              <span className="w-1.5 h-1.5 bg-[#C0823E]" />
              <span>{c.hero.label}</span>
            </div>

            <h1
              id="contract-review-heading"
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-charcoal leading-[1.08] tracking-tight"
            >
              {c.hero.headingLines[0]}
              <br />
              {c.hero.headingLines[1]}
            </h1>

            <p className="font-serif text-xl sm:text-2xl md:text-3xl text-charcoal/85 font-normal tracking-wide">
              {c.hero.subheading}
            </p>

            <div className="pt-6 border-t border-charcoal/10 space-y-5 font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed max-w-[600px]">
              <p>{c.hero.body[0]}</p>
              <p>{c.hero.body[1]}</p>
              <p className="text-charcoal font-medium pt-1">{c.hero.body[2]}</p>
            </div>

            {c.hero.trustLine && (
              <div className="pt-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal/60 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#C0823E]" />
                  <span>{c.hero.trustLine}</span>
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Fee & Direct Copyable Email */}
          <div className="lg:col-span-5 space-y-6 lg:pt-2">
            <div className="border border-charcoal/15 border-t-2 border-t-[#C0823E] bg-white p-6 md:p-8 space-y-3 shadow-2xs">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#C0823E] font-bold block">
                {c.hero.feeLabel}
              </span>
              <p className="font-serif text-2xl sm:text-3xl font-medium text-charcoal tracking-tight">
                {c.hero.feeValue}
              </p>
            </div>

            <div className="border border-charcoal/15 bg-white p-6 md:p-8 space-y-4 shadow-2xs">
              <div className="flex items-center space-x-2 text-[#C0823E] text-xs font-mono">
                <Mail className="h-4 w-4" />
                <span className="uppercase tracking-widest font-bold text-[10px]">
                  {c.hero.contactLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-serif text-xl sm:text-2xl font-bold text-charcoal select-all break-all">
                  {c.hero.email}
                </span>

                <button
                  type="button"
                  onClick={() => handleCopyEmail("hero")}
                  aria-label={c.hero.copyAriaLabel}
                  className="inline-flex items-center gap-1.5 border border-charcoal/20 hover:border-[#C0823E] bg-[#FAF8F4] hover:bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-charcoal/80 hover:text-[#C0823E] transition-colors cursor-pointer shrink-0"
                >
                  {copiedSource === "hero" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C0823E]" />
                      <span>{c.hero.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{c.hero.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
          SECTION 02 — APPROACH / BERATUNGSANSATZ (Manifesto Split Layout)
          ========================================================================= */}
      <section
        id="beratungsansatz"
        aria-labelledby="beratungsansatz-heading"
        className="py-16 md:py-24 border-b border-charcoal/10 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Label & Heading */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
              {c.approach.label}
            </span>
            <h2
              id="beratungsansatz-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.14]"
            >
              {c.approach.heading}
            </h2>
          </div>

          {/* Right Column: Editorial Copy & Emphasised Closing Statement */}
          <div className="lg:col-span-7 space-y-6 text-charcoal/85 font-sans text-base sm:text-lg leading-relaxed lg:pt-8 max-w-2xl">
            {c.approach.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <p className="pt-5 border-t border-charcoal/10 text-charcoal font-medium">
              {c.approach.closingStatement}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03 — SCOPE / LEISTUNGSUMFANG (Numbered "So arbeitet Varda" Layout)
          ========================================================================= */}
      <section
        id="leistungsumfang"
        aria-labelledby="leistungsumfang-heading"
        className="py-16 md:py-20 border-b border-charcoal/10 relative"
      >
        <div className="space-y-4 mb-12 md:mb-14 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
            {c.scope.label}
          </span>
          <h2
            id="leistungsumfang-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
          >
            {c.scope.heading}
          </h2>
          <p className="font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed max-w-3xl pt-1">
            {c.scope.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-stretch">
          {c.scope.items.map((item) => (
            <div
              key={item.num}
              className="border-t border-charcoal/25 pt-6 flex flex-col justify-start space-y-3.5 group hover:border-[#C0823E] transition-colors duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#C0823E] tracking-widest uppercase">
                  {item.num}
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal leading-snug">
                {item.title}
              </h3>
              <p className="font-sans text-sm sm:text-[15px] text-charcoal/80 leading-relaxed pt-1">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 04 — EXAMPLE / BEISPIEL (Rectangular Excerpt & Semantic Redline)
          ========================================================================= */}
      <section
        id="beispiel"
        aria-labelledby="beispiel-heading"
        className="py-16 md:py-24 border-b border-charcoal/10 relative"
      >
        <div className="space-y-4 mb-10 md:mb-14 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
            {c.example.label}
          </span>
          <h2
            id="beispiel-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
          >
            {c.example.heading}
          </h2>
          <p className="font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed max-w-3xl pt-1">
            {c.example.context}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column (lg:col-span-7): Understated Rectangular Contract Excerpt Panel */}
          <div className="lg:col-span-7 border border-charcoal/15 bg-[#FAF8F4] divide-y divide-charcoal/15 shadow-2xs">
            {/* Original Draft */}
            <div className="p-6 sm:p-8 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-charcoal/55 font-bold block">
                {c.example.originalLabel}
              </span>
              <p className="font-serif text-base sm:text-lg text-charcoal/80 leading-relaxed">
                {c.example.originalDraft}
              </p>
            </div>

            {/* Illustrative Legal Redline */}
            <div className="p-6 sm:p-8 space-y-3 bg-white border-t-2 border-t-[#C0823E]">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#C0823E] font-bold block">
                {c.example.redlineLabel}
              </span>
              <p className="font-serif text-base sm:text-lg text-charcoal leading-relaxed">
                {c.example.redlineSegments.map((segment, idx) => {
                  if (segment.type === "del") {
                    return (
                      <del
                        key={idx}
                        className="text-[#8F3A3A] bg-[#8F3A3A]/8 line-through decoration-[#8F3A3A]/75 px-0.5"
                      >
                        {segment.content}
                      </del>
                    );
                  }
                  if (segment.type === "ins") {
                    return (
                      <ins
                        key={idx}
                        className="text-[#2D5F43] bg-[#2D5F43]/8 underline decoration-[#2D5F43]/75 underline-offset-4 px-0.5"
                      >
                        {segment.content}
                      </ins>
                    );
                  }
                  return <React.Fragment key={idx}>{segment.content}</React.Fragment>;
                })}
              </p>
            </div>
          </div>

          {/* Right Column (lg:col-span-5): Explanation & Disclaimer Note */}
          <div className="lg:col-span-5 space-y-5 lg:pt-1">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal leading-snug">
              {c.example.explanationHeading}
            </h3>

            <div className="space-y-4 font-sans text-base text-charcoal/85 leading-relaxed">
              {c.example.explanationParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-charcoal/15">
              <p className="font-mono text-xs text-charcoal/60 leading-relaxed">
                {c.example.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05 — TYPES OF CONTRACTS / VERTRAGSARTEN (Editorial List)
          ========================================================================= */}
      <section
        id="vertragsarten"
        aria-labelledby="vertragsarten-heading"
        className="py-16 md:py-24 border-b border-charcoal/10 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Label, Heading, Intro & Closing */}
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
              {c.contractTypes.label}
            </span>
            <h2
              id="vertragsarten-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
            >
              {c.contractTypes.heading}
            </h2>
            <p className="font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed pt-1">
              {c.contractTypes.intro}
            </p>
            <p className="font-sans text-sm sm:text-base text-charcoal/70 leading-relaxed pt-4 border-t border-charcoal/10">
              {c.contractTypes.closing}
            </p>
          </div>

          {/* Right Column: Restrained Editorial List with Fine Dividing Lines */}
          <div className="lg:col-span-7 lg:pt-2">
            <ul className="border-t border-charcoal/20 divide-y divide-charcoal/15">
              {c.contractTypes.categories.map((category, idx) => (
                <li
                  key={category}
                  className="py-4 sm:py-4.5 flex items-baseline justify-between gap-4"
                >
                  <span className="font-serif text-lg sm:text-xl text-charcoal font-normal">
                    {category}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-[#C0823E] font-bold shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06 — FEES / HONORAR (Editorial Fee Schedule)
          ========================================================================= */}
      <section
        id="honorar"
        aria-labelledby="honorar-heading"
        className="py-16 md:py-24 border-b border-charcoal/10 relative"
      >
        <div className="space-y-4 mb-12 md:mb-14 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
            {c.fees.label}
          </span>
          <h2
            id="honorar-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
          >
            {c.fees.heading}
          </h2>
          <p className="font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed max-w-3xl pt-1">
            {c.fees.intro}
          </p>
        </div>

        <div className="border-t border-charcoal/20 divide-y divide-charcoal/15">
          {c.fees.tiers.map((tier) => (
            <div
              key={tier.code}
              className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline"
            >
              <div className="lg:col-span-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
                  {tier.code}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal leading-snug">
                  {tier.title}
                </h3>
                <p className="font-sans text-base text-charcoal/80 leading-relaxed max-w-2xl pt-1">
                  {tier.description}
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-charcoal tracking-tight">
                  {tier.fee}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-charcoal/20">
          <p className="font-sans text-sm sm:text-base text-charcoal/75 leading-relaxed max-w-3xl">
            {c.fees.closing}
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 07 — PROCESS / ABLAUF (Numbered "So arbeitet Varda" Layout)
          ========================================================================= */}
      <section
        id="ablauf"
        aria-labelledby="ablauf-heading"
        className="py-16 md:py-20 border-b border-charcoal/10 relative"
      >
        <div className="space-y-4 mb-12 md:mb-14 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
            {c.process.label}
          </span>
          <h2
            id="ablauf-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
          >
            {c.process.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-stretch">
          {c.process.steps.map((step) => (
            <div
              key={step.num}
              className="border-t border-charcoal/25 pt-6 flex flex-col justify-start space-y-3.5 group hover:border-[#C0823E] transition-colors duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#C0823E] tracking-widest uppercase">
                  {step.num}
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal leading-snug">
                {step.title}
              </h3>
              <p className="font-sans text-sm sm:text-[15px] text-charcoal/80 leading-relaxed pt-1">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 08 — YOUR LAWYER / IHR ANSPRECHPARTNER (Existing Portrait)
          ========================================================================= */}
      <section
        id="ansprechpartner"
        aria-labelledby="ansprechpartner-heading"
        className="py-16 md:py-24 border-b border-charcoal/10 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Existing Approved Portrait */}
          <div className="lg:col-span-5 space-y-3">
            <div className="bg-white border border-charcoal/15 p-2 sm:p-3 overflow-hidden shadow-2xs">
              <div className="relative w-full aspect-[3/4] bg-stone-100 overflow-hidden">
                <img
                  src={konstiClarity}
                  alt={c.partner.name}
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-charcoal/50 flex items-center justify-between pt-1 px-1">
              <span>{c.partner.name}</span>
              <span>{c.partner.locationLabel}</span>
            </div>
          </div>

          {/* Right Column: Editorial Biography Summary & Link */}
          <div className="lg:col-span-7 space-y-6 max-w-2xl">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
                {c.partner.label}
              </span>
              <h2
                id="ansprechpartner-heading"
                className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
              >
                {c.partner.heading}
              </h2>
            </div>

            <div className="pt-2 border-t border-charcoal/10 space-y-1">
              <p className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
                {c.partner.name}
              </p>
              <p className="font-mono text-xs uppercase tracking-widest text-charcoal/65">
                {c.partner.role}
              </p>
            </div>

            <div className="space-y-4 font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed pt-1">
              {c.partner.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-charcoal/10">
              <a
                href={c.partner.profileLinkHref}
                onClick={(e) => onNavigateHome?.(e, "#konstantin")}
                className="font-mono text-xs uppercase tracking-[0.15em] font-bold text-charcoal hover:text-[#C0823E] border-b border-charcoal/40 hover:border-[#C0823E] pb-1 transition-colors inline-flex items-center"
              >
                <span>{c.partner.profileLinkLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 09 — FAQ / HÄUFIGE FRAGEN (Accessible Disclosure, All in DOM)
          ========================================================================= */}
      <section
        id="haeufige-fragen"
        aria-labelledby="faq-heading"
        className="py-16 md:py-24 border-b border-charcoal/10 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
              {c.faq.label}
            </span>
            <h2
              id="faq-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
            >
              {c.faq.heading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-charcoal/20 divide-y divide-charcoal/15 border-b border-b-charcoal/20">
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
                        className="w-full py-5 sm:py-6 flex items-start justify-between gap-6 text-left cursor-pointer group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C0823E]"
                      >
                        <span className="font-serif text-lg sm:text-xl font-medium text-charcoal group-hover:text-[#C0823E] transition-colors leading-snug">
                          {item.question}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 text-charcoal/50 group-hover:text-[#C0823E] shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#C0823E]" : ""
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
                      <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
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
          SECTION 10 — CONTACT / KONTAKT (No Buttons / Forms / Upload / Booking)
          ========================================================================= */}
      <section
        id="vertragspruefung-kontakt"
        aria-labelledby="vertragspruefung-kontakt-heading"
        className="py-16 md:py-24 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading, Subheading, Body & Closing Note */}
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C0823E] font-bold block">
              {c.contact.label}
            </span>
            <h2
              id="vertragspruefung-kontakt-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal leading-[1.12]"
            >
              {c.contact.heading}
            </h2>
            <p className="font-serif text-xl sm:text-2xl text-charcoal/85 font-normal tracking-wide">
              {c.contact.subheading}
            </p>
            <p className="font-sans text-base sm:text-lg text-charcoal/85 leading-relaxed max-w-2xl pt-2">
              {c.contact.body}
            </p>
            <p className="font-sans text-sm sm:text-base text-charcoal/70 leading-relaxed max-w-2xl pt-4 border-t border-charcoal/10">
              {c.contact.closingNote}
            </p>
          </div>

          {/* Right Column: Rectangular Contact Details Panel */}
          <div className="lg:col-span-5 border border-charcoal/15 border-t-2 border-t-[#C0823E] bg-white p-6 md:p-8 space-y-6 shadow-2xs">
            <div className="space-y-1 pb-4 border-b border-charcoal/10">
              <p className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
                {c.contact.name}
              </p>
              <p className="font-mono text-xs uppercase tracking-widest text-charcoal/65">
                {c.contact.role}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center space-x-2 text-[#C0823E] text-xs font-mono">
                <Mail className="h-4 w-4" />
                <span className="uppercase tracking-widest font-bold text-[10px]">
                  {c.contact.emailLabel}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${c.contact.email}`}
                  className="font-serif text-xl sm:text-2xl font-bold text-charcoal hover:text-[#C0823E] transition-colors select-all break-all"
                >
                  {c.contact.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyEmail("contact")}
                  aria-label={c.hero.copyAriaLabel}
                  className="inline-flex items-center gap-1.5 border border-charcoal/20 hover:border-[#C0823E] bg-[#FAF8F4] hover:bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-charcoal/80 hover:text-[#C0823E] transition-colors cursor-pointer shrink-0"
                >
                  {copiedSource === "contact" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C0823E]" />
                      <span>{c.hero.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{c.hero.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-charcoal/10">
              <div className="flex items-center space-x-2 text-[#C0823E] text-xs font-mono">
                <MapPin className="h-4 w-4" />
                <span className="uppercase tracking-widest font-bold text-[10px]">
                  {c.contact.addressLabel}
                </span>
              </div>
              <address className="not-italic font-serif text-lg text-charcoal leading-snug">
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
