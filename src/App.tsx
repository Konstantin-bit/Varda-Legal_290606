/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import EditorialHome from "./EditorialHome";
import "./editorial.css";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Check, 
  Globe, 
  Calendar, 
  Phone, 
  ArrowUpRight, 
  ChevronRight, 
  ChevronDown, 
  BookOpen, 
  Sliders, 
  Plus, 
  X, 
  CheckCircle2,
  Lock,
  Building,
  Menu,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Camera,
  Target,
  Scale,
  GitFork,
  Compass,
  FileText,
  Layers,
  Zap
} from "lucide-react";
import { content, Language, Article } from "./types";
import {
  staticContentData,
  siteMetadata,
  buildJsonLdSchema,
  contractReviewMetadata,
  buildContractReviewJsonLdSchema
} from "./staticContent";
import VardaNavigator from "./components/VardaNavigator";
import ContractReviewPage from "./components/ContractReviewPage";

import vardaHeroConversationImage from "./assets/images/varda-hero-conversation.png"
import vardaHeroConversation640 from "./assets/images/optimized/varda-hero-conversation-640w.webp"
import vardaHeroConversation1122 from "./assets/images/optimized/varda-hero-conversation-1122w.webp"
import vardaWorkingMethodImage from "./assets/images/varda-working-method.png"
import vardaWorkingMethod640 from "./assets/images/optimized/varda-working-method-640w.webp"
import vardaWorkingMethod1122 from "./assets/images/optimized/varda-working-method-1122w.webp"
import vardaFounderPortraitImage from "./assets/images/varda-founder-portrait.png"
import vardaFounderPortrait640 from "./assets/images/optimized/varda-founder-portrait-640w.webp"
import vardaFounderPortrait1122 from "./assets/images/optimized/varda-founder-portrait-1122w.webp"
import vardaContactCashmereImage from "./assets/images/varda-contact-cashmere.png"
import vardaContactCashmere640 from "./assets/images/optimized/varda-contact-cashmere-640w.webp"
import vardaContactCashmere1122 from "./assets/images/optimized/varda-contact-cashmere-1122w.webp"

// Dedicated environment/variable configuration for recipient email
const CONTACT_FORM_RECIPIENT = import.meta.env.VITE_CONTACT_FORM_RECIPIENT || "info@vardalegal.com";

const aliases:Record<string,string>={home:'oben',letsgo:'kontakt',konstantin:'ich','so-arbeitet-varda':'arbeit','startups-scaleups':'struktur',mandate:'struktur',manifest:'arbeit','selected-deal':'transaktion','selected-experience':'ich',erfahrung:'ich',experience:'ich',fokus:'ma',methode:'arbeit',wir:'ich','beispiel-output':'mag'};
function getSection(id:string){return document.getElementById(id==='home'&&document.querySelector('.editorial')?'oben':id) || document.getElementById(aliases[id]||'')}
export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname.toLowerCase();
      if (path.startsWith("/en") || path === "/en") {
        return "EN";
      }
    }
    return "DE";
  });
  const [currentView, setCurrentView] = useState<"website" | "navigator" | "vertragspruefung">(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname.toLowerCase();
      if (
        path === "/vertragspruefung" ||
        path === "/vertragspruefung/" ||
        path === "/en/contract-review" ||
        path === "/en/contract-review/"
      ) {
        return "vertragspruefung";
      }
    }
    return "website";
  });
  const [activeSection, setActiveSection] = useState("home");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const handleNavigateToConsult = (_msg: string) => {
    getSection("letsgo")?.scrollIntoView({ behavior: "smooth" });
  };

  // Menu and legal modal state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<"impressum" | "datenschutz" | null>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpenRef = useRef(false);

  // Close drawer or legal modal on Escape key, trap focus inside drawer, and lock background scroll while open
  useEffect(() => {
    if (!isMenuOpen && !activeLegalModal) {
      if (wasMenuOpenRef.current) {
        wasMenuOpenRef.current = false;
        menuTriggerRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    if (isMenuOpen) {
      wasMenuOpenRef.current = true;
    } else if (activeLegalModal) {
      // Transitioned to a legal modal; skip restoring focus to the menu trigger
      wasMenuOpenRef.current = false;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let focusRaf: number | undefined;
    if (isMenuOpen && !activeLegalModal) {
      focusRaf = requestAnimationFrame(() => {
        drawerCloseRef.current?.focus();
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeLegalModal) {
          setActiveLegalModal(null);
        } else if (isMenuOpen) {
          setIsMenuOpen(false);
        }
        return;
      }

      if (e.key === "Tab" && isMenuOpen && !activeLegalModal && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !drawerRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !drawerRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (focusRaf !== undefined) cancelAnimationFrame(focusRaf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen, activeLegalModal]);

  // Language switcher that switches between / and /en/ (or /vertragspruefung and /en/contract-review) cleanly with window history
  const switchLanguage = (newLang: Language) => {
    setLang(newLang);
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      const currentPath = window.location.pathname.toLowerCase();
      const isContractReviewPath =
        currentView === "vertragspruefung" ||
        currentPath === "/vertragspruefung" ||
        currentPath === "/vertragspruefung/" ||
        currentPath === "/en/contract-review" ||
        currentPath === "/en/contract-review/";

      if (isContractReviewPath) {
        const targetPath = newLang === "EN" ? "/en/contract-review/" : "/vertragspruefung/";
        if (window.location.pathname !== targetPath) {
          window.history.pushState(null, "", targetPath);
        }
        return;
      }

      const targetPath = newLang === "EN" ? "/en/" : "/";
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, "", targetPath + (hash || ""));
      }
    }
  };

  const homeBasePath = lang === "EN" ? "/en/" : "/";
  const contractReviewPath = lang === "EN" ? "/en/contract-review/" : "/vertragspruefung/";

  const navigateToContractReview = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", contractReviewPath);
    }
    setCurrentView("vertragspruefung");
    setSelectedArticle(null);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToWebsite = (e: React.MouseEvent<HTMLAnchorElement>, targetHash?: string) => {
    e.preventDefault();
    const cleanHash = targetHash ? (targetHash.startsWith("#") ? targetHash : `#${targetHash}`) : "";
    const nextUrl = `${homeBasePath}${cleanHash === "#home" ? "" : cleanHash}`;
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", nextUrl);
    }
    setCurrentView("website");
    setSelectedArticle(null);
    setIsMenuOpen(false);
    setTimeout(() => {
      if (cleanHash && cleanHash !== "#home") {
        const el = getSection(cleanHash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 120);
  };

  // Standalone linkability and language sync routing for "Gründerstruktur Check", Varda Legal Navigator and Contract Review
  useEffect(() => {
    const handleRouting = () => {
      const hash = window.location.hash;
      const path = window.location.pathname.toLowerCase();
      const isDeContractReview = path === "/vertragspruefung" || path === "/vertragspruefung/";
      const isEnContractReview = path === "/en/contract-review" || path === "/en/contract-review/";

      if (path.startsWith("/en") || path === "/en") {
        setLang("EN");
      } else if (!hash.includes("en")) {
        setLang("DE");
      }

      if (hash === "#navigator") {
        setCurrentView("navigator");
        setLang("DE");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#en/navigator" || hash === "#navigator/en" || hash === "#en-navigator") {
        setCurrentView("navigator");
        setLang("EN");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#founder-structure-check") {
        setLang("EN");
        setCurrentView("website");
        setTimeout(() => {
          const element = document.getElementById("founder-structure-check");
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      } else if (hash === "#gruenderstruktur-check") {
        setLang("DE");
        setCurrentView("website");
        setTimeout(() => {
          const element = document.getElementById("gruenderstruktur-check");
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      } else {
        const anchors = [
          "#oben","#struktur","#tech","#arbeit","#mag","#ich",
          "#home", 
          "#fokus", 
          "#methode", 
          "#beispiel-output", 
          "#wir", 
          "#letsgo",
          "#ma",
          "#transaktion",
          "#selected-deal",
          "#selected-experience",
          "#erfahrung",
          "#experience",
          "#startups-scaleups",
          "#mandate",
          "#so-arbeitet-varda",
          "#manifest",
          "#konstantin",
          "#kontakt"
        ];
        if (anchors.includes(hash)) {
          if (isDeContractReview || isEnContractReview) {
            const targetBase = isEnContractReview ? "/en/" : "/";
            window.history.replaceState(null, "", targetBase + hash);
          }
          setCurrentView("website");
          setTimeout(() => {
            const element = getSection(hash.slice(1));
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }, 150);
        } else if (isEnContractReview) {
          setLang("EN");
          setCurrentView("vertragspruefung");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (isDeContractReview) {
          setLang("DE");
          setCurrentView("vertragspruefung");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          setCurrentView("website");
        }
      }
    };

    // Run on initial mount
    handleRouting();

    // Listen to hash and popstate changes
    window.addEventListener("hashchange", handleRouting);
    window.addEventListener("popstate", handleRouting);
    return () => {
      window.removeEventListener("hashchange", handleRouting);
      window.removeEventListener("popstate", handleRouting);
    };
  }, []);

  // Enforce correct HTML browser title & Meta / Open Graph / Canonical & JSON-LD schema injection dynamically for GEO/AEO optimization
  useEffect(() => {
    // 1. Determine active page content parameters
    const origin = typeof window !== "undefined" ? window.location.origin : "https://vardalegal.com";
    const activeMeta =
      currentView === "vertragspruefung"
        ? contractReviewMetadata[lang]
        : siteMetadata[lang];
    const canonicalUrl = activeMeta.canonicalUrl;

    // Sync html root lang attribute
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.lang = activeMeta.htmlLang;
    }

    let pageTitle = activeMeta.title;
    let pageDescription = activeMeta.description;
    const pageImage = activeMeta.ogImageUrl;
    const pageImageAlt = activeMeta.ogImageAlt;
    let pageType = "website";

    if (currentView === "navigator") {
      pageTitle = lang === "DE" ? "Varda Legal Navigator | Executive Checks" : "Varda Legal Navigator | Executive Checks";
      pageDescription = lang === "DE"
        ? "Unser interaktives Kanzlei-Prüfungs-Toolkit bietet unmittelbare Orientierung für Corporate- und Handelsrecht. Executive Checks für Gesellschaftsstrukturen und Commercial-Risk-Faktoren."
        : "Our interactive legal assessment toolkit brings immediate governance precision to your browser. Checks for share structures, corporate compliance and commercial contracts.";
    } else if (selectedArticle && currentView === "website") {
      pageTitle = `${selectedArticle.title} | Varda Legal`;
      pageDescription = selectedArticle.abstract || selectedArticle.excerpt || pageDescription;
      pageType = "article";
    }

    // 2. Set title isomorphically
    document.title = pageTitle;

    // 3. Dynamic Canonical Link injection
    let canonicalLink = document.querySelector("link[rel='canonical']");
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    // 3b. Dynamic Reciprocal hreflang injection
    const updateHreflang = (hreflang: string, href: string) => {
      let link = document.querySelector(`link[rel='alternate'][hreflang='${hreflang}']`);
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "alternate");
        link.setAttribute("hreflang", hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute("href", href);
    };
    updateHreflang("de", activeMeta.hreflangDe);
    updateHreflang("en", activeMeta.hreflangEn);
    updateHreflang("x-default", activeMeta.hreflangXDefault);

    // 4. Set Standard and Open Graph meta-tags
    const updateMetaTag = (attrName: "name" | "property", attrVal: string, contentVal: string) => {
      let tag = document.querySelector(`meta[${attrName}='${attrVal}']`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrVal);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", contentVal);
    };

    updateMetaTag("name", "title", pageTitle);
    updateMetaTag("name", "description", pageDescription);
    updateMetaTag("property", "og:title", pageTitle);
    updateMetaTag("property", "og:description", pageDescription);
    updateMetaTag("property", "og:image", pageImage);
    updateMetaTag("property", "og:image:width", String(activeMeta.ogImageWidth));
    updateMetaTag("property", "og:image:height", String(activeMeta.ogImageHeight));
    updateMetaTag("property", "og:image:alt", pageImageAlt);
    updateMetaTag("property", "og:url", canonicalUrl);
    updateMetaTag("property", "og:type", pageType);
    updateMetaTag("property", "og:site_name", "Varda Legal");
    updateMetaTag("property", "og:locale", activeMeta.ogLocale);
    updateMetaTag("property", "og:locale:alternate", activeMeta.ogLocaleAlternate);
    updateMetaTag("name", "twitter:card", "summary_large_image");
    updateMetaTag("name", "twitter:title", pageTitle);
    updateMetaTag("name", "twitter:description", pageDescription);
    updateMetaTag("name", "twitter:image", pageImage);
    updateMetaTag("name", "twitter:image:alt", pageImageAlt);

    // 5. Build structured JSON-LD data from single source of truth
    const baseSchema = (
      currentView === "vertragspruefung"
        ? buildContractReviewJsonLdSchema(lang)
        : buildJsonLdSchema(lang)
    ) as { "@context": string; "@graph": any[] };
    const graph: any[] = [...baseSchema["@graph"]];

    // If on Varda Navigator view, inject WebPage and Service JSON-LD schemas
    if (currentView === "navigator") {
      graph.push({
        "@type": "WebPage",
        "@id": "https://vardalegal.com/#navigator-page",
        "name": "Varda Legal Navigator",
        "description": "Interactive Executive Assessment tools for Corporate, Shareholders, Share structures and Commercial issues.",
        "url": "https://vardalegal.com/#navigator"
      });
      graph.push({
        "@type": "Service",
        "@id": "https://vardalegal.com/#navigator-service",
        "name": "Varda Legal Navigator",
        "serviceType": "Legal Checkup and Interactive Analysis",
        "provider": {
          "@id": "https://vardalegal.com/#legalservice"
        },
        "description": "Structured digital assessment tools providing decision support for founder agreements, corporate risk, and financial preparations."
      });
    }

    // If reading an article on the main site, inject BlogPosting and FAQPage if FAQ questions exist
    if (selectedArticle && currentView === "website") {
      graph.push({
        "@type": "BlogPosting",
        "@id": `${canonicalUrl}#entry`,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl
        },
        "headline": selectedArticle.title,
        "datePublished": selectedArticle.date,
        "description": selectedArticle.excerpt || selectedArticle.abstract,
        "author": {
          "@type": "Person",
          "name": "Dr. Konstantin Filbinger"
        },
        "publisher": {
          "@id": "https://www.vardalegal.com/#legalservice"
        }
      });

      if (selectedArticle.faq && selectedArticle.faq.length > 0) {
        graph.push({
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": selectedArticle.faq.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.answer
            }
          }))
        });
      }
    }

    // Add blogs schema on homepage/navigator views only (never overwrite Contract Review pages with homepage blog schema)
    if (currentView !== "vertragspruefung") {
      graph.push({
        "@type": "Blog",
        "@id": "https://vardalegal.com/#blog",
        "name": "Denkwerk",
        "publisher": {
          "@id": "https://vardalegal.com/#legalservice"
        },
        "blogPost": [
          {
            "@type": "BlogPosting",
            "headline": "Die Series A-Runde in Deutschland: Anatomie des Term Sheets",
            "datePublished": "2026-05-14",
            "abstract": "Liquidationspräferenzen, Vesting-Klauseln und Anti-Dilution: Ein pragmatischer Navigator durch die wichtigsten Deal-Terms deutscher VCs im Jahr 2026."
          },
          {
            "@type": "BlogPosting",
            "headline": "VSOP vs. ESOP: Was bringt Schlüsselmitarbeiter wirklich zum Bleiben?",
            "datePublished": "2026-04-03",
            "abstract": "Virtuelle Mitarbeiterbeteiligungsprogramme (VSOP) sind der deutsche Standard. Doch wie gestaltet man sie steuerlich optimal und motivationsfördernd?"
          },
          {
            "@type": "BlogPosting",
            "headline": "Fintech & BaFin: Lizenzierungsgrenzen klug navigieren",
            "datePublished": "2026-03-12",
            "abstract": "Wann greift das KWG oder ZAG? Wie junge Fintech-Scaleups regulatorische Fallstricke umgehen und Partnerschaften rechtssicher strukturieren."
          }
        ]
      });
    }

    const consolidatedSchema = {
      "@context": "https://schema.org",
      "@graph": graph
    };

    // Remove any previously injected script
    const existingScript = document.getElementById("ld-json-schema");
    if (existingScript) {
      existingScript.remove();
    }

    // Inject the final consolidated script
    const script = document.createElement("script");
    script.id = "ld-json-schema";
    script.type = "application/ld+json";
    script.innerHTML = JSON.stringify(consolidatedSchema);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("ld-json-schema");
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [lang, currentView, selectedArticle]);

  // Active section spy on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "transaktion", "selected-experience", "mandate", "so-arbeitet-varda", "manifest", "konstantin", "letsgo"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const d = content[lang];
  const sc = staticContentData[lang];

  return (
    <div className="relative min-h-screen bg-paper-light text-charcoal selection:bg-[#8F5E27] selection:text-white">
      {lang==="DE" && currentView==="website" ? <EditorialHome onLegal={setActiveLegalModal}/> : <>
      {/* Structural Varda Grid Lines - Background overlay (Subtle margins/columns mimic) */}
      <div className="pointer-events-none fixed inset-y-0 left-1/4 z-0 w-[1px] bg-charcoal/5 hidden md:block" />
      <div className="pointer-events-none fixed inset-y-0 left-2/4 z-0 w-[1px] bg-charcoal/5 hidden md:block" />
      <div className="pointer-events-none fixed inset-y-0 left-3/4 z-0 w-[1px] bg-charcoal/5 hidden md:block" />

      {/* HEADER NAVIGATION */}
      <header className="sticky top-0 z-40 w-full border-b border-charcoal/10 bg-paper-light/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-4 px-4 py-3 sm:py-3.5 md:px-8">
          {/* Logo Stacked */}
          <a 
            href={homeBasePath}
            onClick={(e) => navigateToWebsite(e, "#home")}
            className="flex flex-col justify-center min-h-[44px] sm:min-h-0 select-none leading-none group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-4 focus-visible:ring-offset-paper-light"
          >
            <span className="font-display text-lg font-bold tracking-[0.22em] text-charcoal leading-none">VARDA</span>
            <span className="font-sans text-[10px] font-semibold tracking-[0.42em] text-charcoal/70 leading-none mt-1">LEGAL</span>
          </a>

          {/* Desktop Visible Editorial Navigation Links */}
          <nav
            aria-label={sc.navAriaLabel}
            className="hidden xl:flex items-center gap-6 font-sans text-[13px] font-medium tracking-[0.01em] text-[#3A3A40] whitespace-nowrap"
          >
            {staticContentData[lang].navLinks.map((navItem) => {
              const isContractReviewLink =
                navItem.href.includes("vertragspruefung") || navItem.href.includes("contract-review");
              const hashIndex = navItem.href.indexOf("#");
              const targetHash = hashIndex >= 0 ? navItem.href.slice(hashIndex) : "#home";
              const isActive = isContractReviewLink && currentView === "vertragspruefung";

              return (
                <a
                  key={navItem.href}
                  href={navItem.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) =>
                    isContractReviewLink
                      ? navigateToContractReview(e)
                      : navigateToWebsite(e, targetHash)
                  }
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-4 focus-visible:ring-offset-paper-light ${
                    isActive
                      ? "text-[#8F5E27] border-[#8F5E27]"
                      : "border-transparent hover:text-charcoal hover:border-charcoal/35"
                  }`}
                >
                  {navItem.label}
                </a>
              );
            })}
          </nav>

          {/* Top Right Controls (Language Switch, Desktop/Tablet CTA, Circular Menu Button) */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {/* Language Switch */}
            <div
              role="group"
              aria-label={lang === "DE" ? "Sprachauswahl" : "Language switcher"}
              className="flex items-center border border-charcoal/15 p-0.5 sm:p-1 font-sans text-[11px] font-medium tracking-[0.04em] bg-white/70"
            >
              <button
                id="lang-de-btn"
                type="button"
                aria-pressed={lang === "DE"}
                onClick={() => switchLanguage("DE")}
                className={`px-2 py-1 min-h-[38px] min-w-[34px] sm:min-h-[28px] sm:min-w-[30px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-inset ${
                  lang === "DE" ? "bg-charcoal text-paper-light" : "text-[#525259] hover:text-charcoal"
                }`}
              >
                DE
              </button>
              <span aria-hidden="true" className="text-charcoal/20 select-none px-0.5 sm:px-0">|</span>
              <button
                id="lang-en-btn"
                type="button"
                aria-pressed={lang === "EN"}
                onClick={() => switchLanguage("EN")}
                className={`px-2 py-1 min-h-[38px] min-w-[34px] sm:min-h-[28px] sm:min-w-[30px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-inset ${
                  lang === "EN" ? "bg-charcoal text-paper-light" : "text-[#525259] hover:text-charcoal"
                }`}
              >
                EN
              </button>
            </div>

            {/* Primary CTA Button (Tablet & Desktop only; available in drawer on narrow mobile) */}
            <a
              href={`${homeBasePath}#letsgo`}
              onClick={(e) => navigateToWebsite(e, "#letsgo")}
              className="hidden sm:inline-flex bg-charcoal text-paper-light hover:bg-[#8F5E27] text-[12.5px] font-sans font-medium tracking-[0.02em] px-4 py-2 sm:px-4.5 min-h-[40px] transition-colors duration-200 shrink-0 items-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
            >
              {d.nav.cta}
            </a>

            {/* Circular Editorial Menu Trigger (>= 44x44px touch target on mobile/tablet) */}
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              aria-controls="varda-nav-drawer"
              className="w-11 h-11 lg:w-10 lg:h-10 rounded-full border border-charcoal/25 hover:border-charcoal flex flex-col items-center justify-center gap-1.5 hover:bg-charcoal hover:text-paper-light transition-colors duration-200 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
              aria-label={lang === "DE" ? "Menü öffnen" : "Open menu"}
            >
              <span aria-hidden="true" className="h-[1.5px] w-4 bg-current block" />
              <span aria-hidden="true" className="h-[1.5px] w-4 bg-current block" />
            </button>
          </div>
        </div>
      </header>

      {/* EDITORIAL FULL-SCREEN NAVIGATION DRAWER */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            ref={drawerRef}
            id="varda-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={lang === "DE" ? "Navigationsmenü" : "Navigation menu"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-[#FAF8F4] text-charcoal flex flex-col overflow-y-auto"
          >
            <div className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 sm:py-8 md:px-12 flex-1 flex flex-col justify-between">
              
              {/* Drawer Header */}
              <div className="flex justify-between items-center pb-6 border-b border-charcoal/12">
                <a
                  href={homeBasePath}
                  onClick={(e) => navigateToWebsite(e, "#home")}
                  className="flex flex-col justify-center min-h-[44px] sm:min-h-0 select-none leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF8F4]"
                >
                  <span className="font-display text-lg font-bold tracking-[0.22em] text-charcoal leading-none">VARDA</span>
                  <span className="font-sans text-[10px] font-semibold tracking-[0.42em] text-charcoal/70 leading-none mt-1">LEGAL</span>
                </a>

                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label={lang === "DE" ? "Menü schließen" : "Close menu"}
                  className="group inline-flex items-center gap-3 text-[#525259] hover:text-charcoal font-sans text-[12px] font-medium tracking-[0.06em] uppercase cursor-pointer transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                >
                  <span>{lang === "DE" ? "Schließen" : "Close"}</span>
                  <span className="w-11 h-11 lg:w-10 lg:h-10 rounded-full border border-charcoal/20 flex items-center justify-center group-hover:border-[#8F5E27] group-hover:text-[#8F5E27] transition-colors">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>

              {/* Drawer Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-10 md:py-14 flex-1 items-start lg:items-center">
                
                {/* Left Column: Direct Contact & Firm Summary */}
                <div className="lg:col-span-4 lg:border-r lg:border-charcoal/12 lg:pr-10 space-y-8 order-2 lg:order-1">
                  <div className="space-y-3">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
                      {lang === "DE" ? "Direkter Kontakt" : "Direct Contact"}
                    </p>
                    <p className="font-serif text-[1.5rem] font-normal text-charcoal leading-snug">
                      Dr. Konstantin Filbinger
                    </p>
                    <p className="font-sans text-[13.5px] text-[#525259] leading-relaxed">
                      Auenstraße 21 · 80469 {lang === "DE" ? "München" : "Munich"}
                    </p>
                  </div>

                  <dl className="space-y-4 pt-6 border-t border-charcoal/12 font-sans">
                    <div className="space-y-0.5">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#63636B]">
                        {sc.contactEmailLabel}
                      </dt>
                      <dd>
                        <a
                          href="mailto:info@vardalegal.com"
                          className="inline-flex items-baseline gap-1.5 text-[15px] font-medium text-charcoal hover:text-[#8F5E27] transition-colors min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                        >
                          <span>info[at]vardalegal.com</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-charcoal/45" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#63636B]">
                        {sc.contactPhoneLabel}
                      </dt>
                      <dd>
                        <a
                          href={sc.contactPhoneHref}
                          className="inline-flex items-baseline text-[15px] font-medium text-charcoal hover:text-[#8F5E27] transition-colors tabular-nums min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                        >
                          {sc.contactPhoneDisplay}
                        </a>
                      </dd>
                    </div>
                    <div className="space-y-0.5">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#63636B]">
                        {sc.contactWhatsappLabel}
                      </dt>
                      <dd className="space-y-1.5">
                        <a
                          href={sc.contactWhatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-1.5 text-[15px] font-medium text-charcoal hover:text-[#8F5E27] transition-colors tabular-nums min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                        >
                          <span>{sc.contactWhatsappDisplay}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-charcoal/45" aria-hidden="true" />
                        </a>
                        <p className="text-[11.5px] leading-[1.55] text-[#525259] max-w-[34ch]">
                          {sc.contactWhatsappNotice}
                        </p>
                      </dd>
                    </div>
                  </dl>

                  <p className="pt-4 border-t border-charcoal/10 font-sans text-[12.5px] text-[#525259] leading-[1.6]">
                    {sc.contactConfidentialityNote}
                  </p>
                </div>

                {/* Right Column: Primary Navigation Links */}
                <nav
                  aria-label={sc.navAriaLabel}
                  className="lg:col-span-8 flex flex-col justify-center w-full order-1 lg:order-2"
                >
                  <div className="border-t border-charcoal/12 divide-y divide-charcoal/12 border-b border-b-charcoal/12 w-full">
                    {[
                      { 
                        label: "M&A", 
                        target: "#ma", 
                        sec: "01",
                        desc: lang === "DE" ? "Unternehmensverkauf & M&A-Transaktionen" : "Company sales & M&A transactions"
                      },
                      { 
                        label: lang === "DE" ? "Startups & Scale-ups" : "Startups & Scale-ups", 
                        target: "#startups-scaleups", 
                        sec: "02",
                        desc: lang === "DE" ? "Gründung, Wachstum & operative Verträge" : "Formation, growth & commercial agreements"
                      },
                      {
                        label: lang === "DE" ? "Vertragsprüfung" : "Contract Review",
                        href: contractReviewPath,
                        isContractReview: true,
                        sec: "03",
                        desc: lang === "DE" ? "Anwaltliche Prüfung von Vertragsentwürfen" : "Lawyer-reviewed commercial contract drafts"
                      },
                      { 
                        label: lang === "DE" ? "So arbeitet Varda" : "How Varda Works", 
                        target: "#so-arbeitet-varda", 
                        sec: "04",
                        desc: lang === "DE" ? "Vier-Schritte-Methode & klare Handlungsempfehlung" : "Four-step methodology & actionable recommendations"
                      },
                      { 
                        label: "Konstantin", 
                        target: "#konstantin", 
                        sec: "05",
                        desc: lang === "DE" ? "Dr. Konstantin Filbinger · Hintergrund & Prinzipien" : "Dr. Konstantin Filbinger · Background & principles"
                      },
                      { 
                        label: lang === "DE" ? "Kontakt" : "Contact", 
                        target: "#letsgo", 
                        sec: "06",
                        desc: lang === "DE" ? "Direkter Kontakt & Erstgespräch" : "Direct contact & consultation"
                      }
                    ].map((menuItem) => (
                      <a
                        key={menuItem.sec}
                        href={menuItem.href ?? `${homeBasePath}${menuItem.target}`}
                        onClick={(e) => {
                          if (menuItem.isContractReview) {
                            navigateToContractReview(e);
                          } else {
                            navigateToWebsite(e, menuItem.target);
                          }
                        }}
                        className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between py-4 sm:py-5 gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-sans text-[11px] font-medium text-[#8F5E27] tracking-[0.1em] tabular-nums select-none">
                            {menuItem.sec}
                          </span>
                          <span className="font-serif text-[1.6rem] sm:text-[2rem] font-normal tracking-[-0.01em] text-charcoal group-hover:text-[#8F5E27] transition-colors">
                            {menuItem.label}
                          </span>
                        </div>
                        <span className="text-[13px] text-[#525259] font-sans pl-8 sm:pl-0 sm:text-right group-hover:text-charcoal transition-colors">
                          {menuItem.desc}
                        </span>
                      </a>
                    ))}
                  </div>

                  {/* Primary Consultation CTA & Secondary Tool Link */}
                  <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <a
                      href={`${homeBasePath}#letsgo`}
                      onClick={(e) => navigateToWebsite(e, "#letsgo")}
                      className="inline-flex items-center justify-center gap-2.5 bg-charcoal text-paper-light hover:bg-[#8F5E27] text-[13px] font-sans font-medium tracking-[0.03em] px-6 py-3 min-h-[44px] w-full sm:w-auto transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                    >
                      <span>{d.nav.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={lang === "DE" ? "/#navigator" : "/en/#en/navigator"}
                      onClick={(e) => {
                        e.preventDefault();
                        const navUrl = lang === "DE" ? "/#navigator" : "/en/#en/navigator";
                        window.history.pushState(null, "", navUrl);
                        setIsMenuOpen(false);
                        setCurrentView("navigator");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="group inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[#8F5E27] hover:text-charcoal transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                    >
                      <span>Varda Legal Navigator</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </nav>
              </div>

              {/* Drawer Bottom Bar */}
              <div className="pt-6 border-t border-charcoal/12 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[12px] font-sans text-[#525259] gap-4">
                <div>© 2026 Dr. Konstantin Filbinger · Varda Legal · {lang === "DE" ? "München" : "Munich"}</div>
                <div className="flex items-center flex-wrap gap-x-5 gap-y-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => { switchLanguage("DE"); setIsMenuOpen(false); }}
                      aria-pressed={lang === "DE"}
                      className={`px-2 py-1 min-h-[32px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] ${lang === "DE" ? "text-charcoal font-semibold border-b border-charcoal" : "text-[#525259] hover:text-charcoal"}`}
                    >
                      DE
                    </button>
                    <span aria-hidden="true" className="text-charcoal/25">·</span>
                    <button
                      type="button"
                      onClick={() => { switchLanguage("EN"); setIsMenuOpen(false); }}
                      aria-pressed={lang === "EN"}
                      className={`px-2 py-1 min-h-[32px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] ${lang === "EN" ? "text-charcoal font-semibold border-b border-charcoal" : "text-[#525259] hover:text-charcoal"}`}
                    >
                      EN
                    </button>
                  </div>
                  <span aria-hidden="true" className="text-charcoal/25">·</span>
                  <button
                    type="button"
                    onClick={() => { setIsMenuOpen(false); setActiveLegalModal("impressum"); }}
                    className="hover:text-charcoal transition-colors cursor-pointer bg-transparent border-none p-0 min-h-[32px] text-[12px] font-sans text-[#525259] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                  >
                    Impressum
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsMenuOpen(false); setActiveLegalModal("datenschutz"); }}
                    className="hover:text-charcoal transition-colors cursor-pointer bg-transparent border-none p-0 min-h-[32px] text-[12px] font-sans text-[#525259] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                  >
                    Datenschutz
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT AREA */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
        
        {currentView === "navigator" ? (
          <VardaNavigator 
            lang={lang} 
            onNavigateToConsult={(data) => {
              // Smooth scroll to the scheduler section #letsgo
              setCurrentView("website");
              const el = document.getElementById("letsgo");
              if (el) {
                setTimeout(() => {
                  el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }
            }} 
            onGoBack={() => {
              setCurrentView("website");
              window.location.hash = "#home";
            }}
          />
        ) : currentView === "vertragspruefung" ? (
          <ContractReviewPage lang={lang} onNavigateHome={navigateToWebsite} />
        ) : (
          <>
            {/* SECTION 1: HOMEPAGE — STAGE 01 EDITORIAL HERO */}
            <section
              id="home"
              className="scroll-mt-24 bg-paper-light pt-10 pb-14 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20 lg:pt-12 lg:pb-16 xl:pt-14 xl:pb-20 border-b border-charcoal/10 relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] gap-10 sm:gap-12 lg:gap-12 xl:gap-16 items-stretch">

                {/* Left Column (~55%): Editorial Typography, Brand Statement, Context, CTAs, Trust Cue */}
                <div className="flex flex-col lg:pr-4 xl:pr-8 lg:pt-2">
                  <div className="space-y-0">
                    {/* Category Line */}
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
                      {d.hero.badge}
                    </p>

                    {/* Headline (H1 Anchor) */}
                    <h1 className="mt-5 sm:mt-6 lg:mt-7 font-serif text-[2.375rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.5rem] xl:text-[4.125rem] font-normal text-charcoal leading-[1.06] tracking-[-0.02em] text-balance">
                      {d.hero.title}
                    </h1>

                    {/* Brand Statement */}
                    <p className="mt-5 sm:mt-6 font-serif italic text-[1.375rem] sm:text-[1.625rem] lg:text-[1.75rem] xl:text-[1.875rem] text-charcoal/85 font-normal leading-[1.3] tracking-[-0.005em]">
                      {d.hero.subtitle}
                    </p>

                    {/* Direct-work Sentence */}
                    {d.hero.directSentence && (
                      <p className="mt-7 sm:mt-8 lg:mt-9 font-sans text-[15px] sm:text-base text-[#3A3A40] leading-[1.68] max-w-[46ch]">
                        {d.hero.directSentence}
                      </p>
                    )}

                    {/* Action CTAs */}
                    <div className="mt-8 sm:mt-9 lg:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-7">
                      <a
                        href="#letsgo"
                        className="inline-flex items-center justify-center bg-charcoal text-paper-light hover:bg-[#8F5E27] text-[13px] font-sans font-medium tracking-[0.04em] px-7 py-3.5 min-h-[44px] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                      >
                        {d.hero.cta}
                      </a>

                      <a
                        href="#so-arbeitet-varda"
                        className="group inline-flex items-center justify-start gap-2 self-start sm:self-auto text-[13px] font-sans font-medium tracking-[0.02em] text-charcoal/85 hover:text-charcoal border-b border-charcoal/30 hover:border-charcoal pb-1 py-1 min-h-[44px] sm:min-h-0 transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-4 focus-visible:ring-offset-paper-light"
                      >
                        <span>{d.hero.secCta}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Discreet Trust Cue — aligned to editorial baseline on desktop */}
                  {d.hero.trustCue && (
                    <div className="mt-9 sm:mt-10 lg:mt-auto lg:pt-10">
                      <div className="border-t border-charcoal/10 pt-4 lg:min-h-[82px]">
                        <p className="font-sans text-[12px] text-[#525259] leading-[1.55] tracking-[0.01em] max-w-[52ch]">
                          {d.hero.trustCue}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column (~45%): Unframed Editorial Portrait & Quiet Caption */}
                <figure className="flex flex-col w-full max-w-[460px] md:max-w-[480px] lg:max-w-[475px] lg:ml-auto mx-auto lg:mx-0">
                  <div className="w-full aspect-[4/5] bg-[#EAE6DE] overflow-hidden">
                    <picture className="block w-full h-full">
                      <source
                        type="image/webp"
                        srcSet={`${vardaHeroConversation640} 640w, ${vardaHeroConversation1122} 1122w`}
                        sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 480px, 475px"
                      />
                      <img
                        src={vardaHeroConversationImage}
                        alt={
                          lang === "DE"
                            ? "Dr. Konstantin Filbinger im Gespräch"
                            : "Dr Konstantin Filbinger in conversation"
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

                  <figcaption className="mt-4 lg:mt-auto lg:pt-4">
                    <div className="border-t border-charcoal/10 pt-4 lg:min-h-[82px] space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                        <span className="font-serif text-[17px] font-normal text-charcoal leading-snug">
                          {lang === "DE" ? "Dr. Konstantin Filbinger" : "Dr Konstantin Filbinger"}
                        </span>
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#8F5E27]">
                          {lang === "DE" ? "GRÜNDER · RECHTSANWALT" : "FOUNDER · LAWYER"}
                        </span>
                      </div>
                      <p className="font-sans text-[12px] text-[#525259] leading-[1.55]">
                        {lang === "DE"
                          ? "Direkte Beratung, wirtschaftliches Urteilsvermögen und persönliche Verantwortung."
                          : "Direct advice, commercial judgment and personal responsibility."}
                      </p>
                    </div>
                  </figcaption>
                </figure>

              </div>
            </section>

        {/* =========================================================================
            SECTION A — SELECTED TRANSACTION / SOCIAL PROOF
            ========================================================================= */}
        <section id="transaktion" aria-labelledby="selected-transaction-heading" className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-white border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]" />
          <div id="selected-deal" className="scroll-mt-24" />
          <div id="ma" className="scroll-mt-24" />

          {/* Editorial Case-Story Header */}
          <div className="max-w-4xl space-y-4 pb-10 md:pb-12">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {lang === "DE" ? "Ausgewählte Transaktion" : "Selected Transaction"}
            </p>
            <h2 id="selected-transaction-heading" className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.06]">
              klima&so <span className="text-[#8F5E27] font-sans font-light mx-1.5" aria-hidden="true">→</span> PYURE
            </h2>
            <p className="font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.68] max-w-[60ch]">
              {staticContentData[lang].transactionDesc}
            </p>
          </div>

          {/* Lead Editorial Pull Quote — Emotional Entry Point */}
          <figure className="border-t border-charcoal/12 py-10 md:py-12">
            <blockquote className="max-w-[30ch] font-serif italic text-[1.625rem] sm:text-[2.125rem] lg:text-[2.5rem] font-normal text-charcoal leading-[1.24] tracking-[-0.015em] text-balance">
              <p>
                {lang === "DE"
                  ? "„Ich hatte während des ganzen Prozesses nie das Gefühl, allein im Cockpit zu sitzen.“"
                  : "“Throughout the entire process, I never felt like I was sitting alone in the cockpit.”"}
              </p>
            </blockquote>
            <figcaption className="mt-5 font-sans text-[11.5px] uppercase tracking-[0.14em] text-[#525259] font-medium">
              — {staticContentData[lang].testimonialAttribution}
            </figcaption>
          </figure>

          {/* Hairline-divided Details Ledger & Complete Original Client Testimonial */}
          <div className="border-t border-charcoal/10 pt-10 md:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

            {/* Left Column: Unboxed Transaction Ledger */}
            <aside className="lg:col-span-4">
              <dl className="divide-y divide-charcoal/10 border-b border-charcoal/10">
                {staticContentData[lang].transactionFacts.map((fact, fIdx) => {
                  const isRole = fact.label.toLowerCase().includes("rolle") || fact.label.toLowerCase().includes("role");
                  return (
                    <div key={fIdx} className="py-3.5 flex items-baseline justify-between gap-4">
                      <dt className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#63636B] shrink-0">
                        {fact.label}
                      </dt>
                      <dd className={`font-sans text-[14px] text-right leading-snug ${isRole ? "font-medium text-[#8F5E27]" : "font-medium text-charcoal"}`}>
                        {fact.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </aside>

            {/* Right Column: Full Verbatim Client Account (Original Sequence & Wording Intact) */}
            <div className="lg:col-span-8 lg:pl-6 xl:pl-10">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#63636B] font-medium mb-5">
                {lang === "DE" ? "Vollständige Rückmeldung" : "Full client account"}
              </p>
              <blockquote className="max-w-[60ch] space-y-5 font-sans text-[15.5px] sm:text-[16px] text-[#3A3A40] leading-[1.74]">
                {staticContentData[lang].testimonialQuotes.map((quote, qIdx) => (
                  <p key={qIdx}>{quote}</p>
                ))}
                <footer className="pt-2">
                  <cite className="not-italic font-sans text-[11.5px] uppercase tracking-[0.14em] text-[#525259] font-medium block">
                    — {staticContentData[lang].testimonialAttribution}
                  </cite>
                </footer>
              </blockquote>
            </div>

          </div>
        </section>

        {/* =========================================================================
            SECTION B — SELECTED PROFESSIONAL EXPERIENCE
            ========================================================================= */}
        <section id="selected-experience" aria-labelledby="selected-experience-heading" className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-paper-light border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]" />
          <div id="erfahrung" className="scroll-mt-24" />
          <div id="experience" className="scroll-mt-24" />

          {/* Institutional Header */}
          <div className="space-y-4 mb-12 md:mb-16 max-w-4xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {lang === "DE" ? "Ausgewählte Erfahrung" : "Selected Experience"}
            </p>
            <h2 id="selected-experience-heading" className="font-serif text-[2rem] sm:text-[2.625rem] md:text-[3rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1] text-balance">
              {lang === "DE" ? (
                <>
                  Varda ist eine junge Kanzlei.
                  <br className="hidden sm:inline" /> Die Erfahrung dahinter ist es nicht.
                </>
              ) : (
                <>
                  Varda is a young firm.
                  <br className="hidden sm:inline" /> The experience behind it isn’t.
                </>
              )}
            </h2>
            <p className="font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.68] max-w-[64ch]">
              {lang === "DE"
                ? "Vor der Gründung von Varda hat Konstantin als Teil internationaler Kanzleiteams an komplexen M&A-Transaktionen und strategischen Technologieprojekten beraten. Die nachstehenden Mandate zeigen eine Auswahl dieser früheren Erfahrung."
                : "Before founding Varda, Konstantin advised on complex M&A transactions and strategic technology projects as part of international law firm teams. The matters below are a selection of that prior experience."}
            </p>
          </div>

          {/* Open 2×2 Institutional Ledger */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-10 md:gap-y-12 items-stretch">
            {staticContentData[lang].experienceCases.map((c, cIdx) => (
              <article key={cIdx} className="border-t border-charcoal/18 pt-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans text-[11px] font-medium text-[#8F5E27] tracking-[0.14em] uppercase">
                      {c.num}
                    </span>
                    <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#63636B]">
                      {c.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-[1.65rem] sm:text-[1.875rem] lg:text-[2rem] font-normal tracking-[-0.015em] text-charcoal leading-[1.18]">
                    {c.parties.includes("→") ? (
                      <>
                        {c.parties.split("→")[0].trim()}{" "}
                        <span className="text-[#8F5E27] font-sans font-light mx-1" aria-hidden="true">→</span>{" "}
                        {c.parties.split("→")[1].trim()}
                      </>
                    ) : (
                      c.parties
                    )}
                  </h3>

                  <p className="font-sans text-[15px] text-[#3A3A40] leading-[1.66] max-w-[50ch]">
                    {c.summary}
                  </p>
                </div>

                <p className="font-sans text-[12px] text-[#525259] tracking-[0.01em] leading-relaxed">
                  {c.attribution}
                </p>
              </article>
            ))}
          </div>

          {/* Selection Clarification & Quiet Link */}
          <div className="mt-12 md:mt-14 pt-6 border-t border-charcoal/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="font-sans text-[13px] text-[#525259] leading-relaxed">
              {lang === "DE"
                ? "Ausgewählte frühere Mandatserfahrung von Dr. Konstantin Filbinger vor Gründung von Varda Legal."
                : "Selected prior experience of Dr Konstantin Filbinger before founding Varda Legal."}
            </p>
            <a
              href="#konstantin"
              className="group inline-flex items-center gap-2 self-start sm:self-auto shrink-0 font-sans text-[12px] uppercase tracking-[0.14em] font-medium text-charcoal hover:text-[#8F5E27] border-b border-charcoal/30 hover:border-[#8F5E27] pb-1 transition-colors whitespace-nowrap"
            >
              <span>{lang === "DE" ? "Mehr über Konstantin" : "More about Konstantin"}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* =========================================================================
            SECTION C — PRACTICE AREAS / MANDATSWELTEN
            ========================================================================= */}
        <section id="mandate" aria-labelledby="mandate-heading" className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-white border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]" />
          <div id="startups-scaleups" className="scroll-mt-24" />
          <div id="beratungsbereiche" className="scroll-mt-24" />
          <div id="fokus" className="scroll-mt-24" />

          {/* Section Header */}
          <div className="space-y-4 mb-12 md:mb-16 max-w-3xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {lang === "DE" ? "Mandatswelten" : "Mandate Worlds"}
            </p>
            <h2 id="mandate-heading" className="font-serif text-[2.125rem] sm:text-[2.75rem] md:text-[3.25rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1]">
              {lang === "DE" ? "Wobei Varda unterstützt." : "Where Varda supports."}
            </h2>
          </div>

          {/* Open 2×2 Practice Areas Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-12 md:gap-y-14 items-stretch">
            {staticContentData[lang].mandatesList.map((mandate, mIdx) => {
              const isCore = Boolean(mandate.badge);
              return (
                <article
                  key={mIdx}
                  className={`${isCore ? "border-t-2 border-[#8F5E27]" : "border-t border-charcoal/18"} pt-6 md:pt-7 flex flex-col justify-between gap-7`}
                >
                  {isCore && (
                    <>
                      <div id="unternehmensverkauf" className="scroll-mt-24" />
                      <div id="ma-mandat" className="scroll-mt-24" />
                      <div id="m-a" className="scroll-mt-24" />
                    </>
                  )}

                  <div className="space-y-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-sans text-[11px] font-medium text-[#8F5E27] tracking-[0.14em] uppercase">
                        {mandate.num}
                      </span>
                      {isCore && (
                        <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#8F5E27] font-medium">
                          {mandate.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-[1.75rem] sm:text-[2rem] font-normal tracking-[-0.015em] text-charcoal leading-[1.18]">
                      {mandate.title}
                    </h3>

                    <p className="font-sans text-[15px] sm:text-[16px] text-[#3A3A40] leading-[1.68] max-w-[50ch]">
                      {mandate.body}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <p className={`font-sans text-[13px] leading-[1.6] ${isCore ? "text-charcoal font-medium" : "text-[#525259]"}`}>
                      {mandate.services}
                    </p>
                    {mandate.linkHref && mandate.linkLabel && (
                      <div>
                        <a
                          href={mandate.linkHref}
                          onClick={navigateToContractReview}
                          className="group inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-[0.14em] font-medium text-charcoal hover:text-[#8F5E27] border-b border-charcoal/30 hover:border-[#8F5E27] pb-1 transition-colors"
                        >
                          <span>{mandate.linkLabel}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            SECTION D — HOW VARDA WORKS / SO ARBEITET VARDA (~75% Photo Weight)
            ========================================================================= */}
        <section id="so-arbeitet-varda" aria-labelledby="methodology-heading" className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-paper-light border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]" />
          <div id="methode" className="scroll-mt-24" />
          <div id="how-varda-works" className="scroll-mt-24" />
          <div id="arbeitsweise" className="scroll-mt-24" />
          <div id="beispiel-output" className="scroll-mt-24" />
          <div id="what-you-get" className="scroll-mt-24" />

          {/* Section Header spanning comfortably above the rebalanced spread */}
          <div className="space-y-4 mb-10 md:mb-14 max-w-3xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
              {lang === "DE" ? "So arbeitet Varda" : "How Varda Works"}
            </p>
            <h2 id="methodology-heading" className="font-serif text-[2.125rem] sm:text-[2.75rem] lg:text-[3rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1]">
              {lang === "DE" ? "So arbeitet Varda." : "How Varda works."}
            </h2>
            <p className="font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.68] max-w-[58ch]">
              {lang === "DE"
                ? "Klare Rechtsberatung beginnt mit dem Verständnis der unternehmerischen Entscheidung. Erst dann geht es um die Rechtslage."
                : "Clear legal advice begins with understanding the commercial decision. Only then does it turn to the legal framework."}
            </p>
          </div>

          {/* Balanced Spread: Supporting Photo Left (~75% of hero scale), Full-Width 2×2 Methodology Right */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,356px)_minmax(0,1fr)] gap-10 lg:gap-14 xl:gap-16 items-start">

            <div className="w-full max-w-[340px] sm:max-w-[360px] lg:max-w-none mx-auto lg:mx-0">
              <div className="w-full aspect-[4/5] bg-[#EAE6DE] overflow-hidden">
                <picture className="block w-full h-full">
                  <source
                    type="image/webp"
                    srcSet={`${vardaWorkingMethod640} 640w, ${vardaWorkingMethod1122} 1122w`}
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 360px, (max-width: 1279px) 320px, 356px"
                  />
                  <img
                    src={vardaWorkingMethodImage}
                    alt={
                      lang === "DE"
                        ? "Dr. Konstantin Filbinger am Schreibtisch"
                        : "Dr Konstantin Filbinger at a desk"
                    }
                    width={1122}
                    height={1402}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_18%] block"
                    referrerPolicy="no-referrer"
                  />
                </picture>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              {/* Numbered 2×2 Editorial Steps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-12 xl:gap-x-14 gap-y-8 md:gap-y-10">
                {staticContentData[lang].methodSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="border-t border-charcoal/18 pt-5 space-y-2.5"
                  >
                    <span className="font-sans text-[11px] font-medium text-[#8F5E27] tracking-[0.14em] uppercase block">
                      {step.num}
                    </span>
                    <h3 className="font-serif text-[1.375rem] sm:text-[1.5rem] font-normal text-charcoal leading-[1.24]">
                      {step.title}
                    </h3>
                    <p className="font-sans text-[15px] text-[#3A3A40] leading-[1.64] max-w-[42ch]">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Fee Statement */}
              <div className="mt-10 md:mt-12 pt-6 border-t border-charcoal/15 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8F5E27] font-medium shrink-0">
                  {staticContentData[lang].feeNoteLabel}
                </span>
                <p className="font-serif text-[1.25rem] sm:text-[1.375rem] text-charcoal font-normal leading-snug">
                  {staticContentData[lang].feeNoteStatement}
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            SECTION E — HALTUNG / MANIFESTO (QUIET TYPOGRAPHIC PAUSE)
            ========================================================================= */}
        <section id="manifest" aria-labelledby="manifesto-heading" className="scroll-mt-24 py-20 md:py-24 lg:py-28 relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-white border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]" />
          <div id="philosophie" className="scroll-mt-24" />
          <div id="haltung" className="scroll-mt-24" />
          <div id="point-of-view" className="scroll-mt-24" />

          <div className="max-w-3xl mx-auto">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27] mb-6">
              {staticContentData[lang].manifestSecNum.replace(/^\d+\s*\/\s*/, "")}
            </p>

            <h2 id="manifesto-heading" className="font-normal">
              <span className="block font-serif text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.875rem] font-normal tracking-[-0.022em] text-charcoal leading-[1.08] text-balance">
                {lang === "DE"
                  ? "Recht ist keine Raketenwissenschaft."
                  : "Law is not rocket science."}
              </span>
              <span className="block mt-3 sm:mt-4 font-serif text-[1.625rem] sm:text-[2rem] md:text-[2.375rem] lg:text-[2.625rem] font-normal tracking-[-0.015em] text-charcoal/78 leading-[1.18] text-balance">
                {lang === "DE"
                  ? "Tun wir nicht so, als wäre es eine."
                  : "Let's not pretend it is."}
              </span>
            </h2>

            <div className="w-10 h-px bg-[#8F5E27]/50 my-9 md:my-11" aria-hidden="true" />

            <div className="max-w-[56ch] space-y-5 font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.74] text-left">
              <p>{staticContentData[lang].manifestParagraphs[0]}</p>
              <p>{staticContentData[lang].manifestParagraphs[1]}</p>
              <p className="pt-3 font-serif text-[1.25rem] sm:text-[1.4rem] text-charcoal leading-[1.48] font-normal">
                {staticContentData[lang].manifestParagraphs[2]}
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION F — ABOUT DR. KONSTANTIN FILBINGER (~95% Photo Weight)
            ========================================================================= */}
        <section id="konstantin" aria-labelledby="konstantin-heading" className="scroll-mt-24 py-[4.5rem] md:py-24 lg:py-28 relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-paper-light border-b border-charcoal/10 [box-shadow:0_0_0_100vmax_#FAF8F4] [clip-path:inset(0_-100vmax)]" />
          <div id="wir" className="scroll-mt-24" />
          <div id="uber-varda" className="scroll-mt-24" />
          <div id="about" className="scroll-mt-24" />

          {/* Asymmetric Spread: Biography & Credentials Left, Principal Sticky Portrait Right (~95% of hero scale) */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] xl:grid-cols-[minmax(0,1fr)_minmax(0,450px)] gap-12 lg:gap-14 xl:gap-16 items-start">

            {/* Right on desktop (top on mobile): Unframed Founder Portrait */}
            <figure className="order-1 lg:order-2 lg:sticky lg:top-28 w-full max-w-[440px] lg:max-w-none mx-auto lg:mx-0">
              <div className="w-full aspect-[4/5] bg-[#EAE6DE] overflow-hidden">
                <picture className="block w-full h-full">
                  <source
                    type="image/webp"
                    srcSet={`${vardaFounderPortrait640} 640w, ${vardaFounderPortrait1122} 1122w`}
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 440px, (max-width: 1279px) 420px, 450px"
                  />
                  <img
                    src={vardaFounderPortraitImage}
                    alt="Dr. Konstantin Filbinger"
                    width={1122}
                    height={1402}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_15%] block"
                    referrerPolicy="no-referrer"
                  />
                </picture>
              </div>
              <figcaption className="mt-3.5 pt-3 border-t border-charcoal/12 font-sans text-[11px] uppercase tracking-[0.14em] text-[#525259]">
                Munich, Germany
              </figcaption>
            </figure>

            {/* Left on desktop: Editorial Biography & Selected Track Record */}
            <div className="order-2 lg:order-1 lg:pr-2 xl:pr-6">
              <div className="space-y-4">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
                  {staticContentData[lang].konstantinSecNum.replace(/^\d+\s*\/\s*/, "")}
                </p>
                <h2 id="konstantin-heading" className="font-serif text-[2.25rem] sm:text-[2.875rem] lg:text-[3.25rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.08]">
                  Dr. Konstantin Filbinger
                </h2>
              </div>

              <div className="mt-7 space-y-5 font-sans text-[16px] sm:text-[17px] text-[#3A3A40] leading-[1.72] max-w-[60ch]">
                {staticContentData[lang].konstantinBio.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {/* Selected Experience Module */}
              <div className="mt-12 pt-10 border-t border-charcoal/15 space-y-7">
                <div className="space-y-2.5">
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F5E27]">
                    {lang === "DE" ? "Ausgewählte Erfahrung" : "Selected Experience"}
                  </p>
                  <h3 className="font-serif text-[1.65rem] sm:text-[2rem] font-normal tracking-[-0.015em] text-charcoal leading-snug">
                    {lang === "DE"
                      ? "Komplexe Mandate. Vor und mit Varda."
                      : "Complex matters. Before and at Varda."}
                  </h3>
                  <p className="font-sans text-[15px] text-[#525259] leading-relaxed max-w-[56ch]">
                    {lang === "DE"
                      ? "Eine Auswahl von Transaktionen und strategischen Projekten aus der Zeit vor und nach der Gründung von Varda."
                      : "A selection of transactions and strategic projects advised on before and after founding Varda."}
                  </p>
                </div>

                {/* 2×2 Editorial Transaction Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 items-stretch">
                  <div className="border-t-2 border-[#8F5E27] pt-4 space-y-1.5">
                    <span className="font-sans text-[10.5px] uppercase tracking-[0.14em] text-[#8F5E27] font-medium block">
                      {lang === "DE" ? "AKTUELL / VARDA · SELL-SIDE M&A" : "CURRENT / VARDA · SELL-SIDE M&A"}
                    </span>
                    <h4 className="font-serif text-[1.375rem] font-normal text-charcoal leading-snug pt-0.5">
                      klima&so <span className="text-[#8F5E27] font-sans font-light mx-1" aria-hidden="true">→</span> PYURE
                    </h4>
                    <p className="font-sans text-[14px] font-medium text-charcoal/90 leading-snug">
                      {lang === "DE" ? "Unternehmensverkauf" : "Company sale"}
                    </p>
                    <p className="font-sans text-[13.5px] text-[#525259] leading-relaxed">
                      {lang === "DE"
                        ? "Federführende rechtliche Beratung der Gesellschafter."
                        : "Lead legal counsel to the shareholders."}
                    </p>
                  </div>

                  <div className="border-t border-charcoal/18 pt-4 space-y-1.5">
                    <span className="font-sans text-[10.5px] uppercase tracking-[0.14em] text-[#63636B] font-medium block">
                      {lang === "DE" ? "FRÜHERE ERFAHRUNG · SELL-SIDE M&A" : "PRIOR EXPERIENCE · SELL-SIDE M&A"}
                    </span>
                    <h4 className="font-serif text-[1.375rem] font-normal text-charcoal leading-snug pt-0.5">
                      Siemens Energy <span className="text-[#8F5E27] font-sans font-light mx-1" aria-hidden="true">→</span> Triton
                    </h4>
                    <p className="font-sans text-[14px] font-medium text-charcoal/90 leading-snug">
                      {lang === "DE"
                        ? "Veräußerung des BIC- / Trench-Geschäfts"
                        : "Sale of the BIC / Trench business"}
                    </p>
                    <p className="font-sans text-[13.5px] text-[#525259] leading-relaxed">
                      {lang === "DE"
                        ? "Beratung als Mitglied des Corporate/M&A-Teams von Ashurst."
                        : "Advised as part of the Ashurst Corporate/M&A team."}
                    </p>
                  </div>

                  <div className="border-t border-charcoal/18 pt-4 space-y-1.5">
                    <span className="font-sans text-[10.5px] uppercase tracking-[0.14em] text-[#63636B] font-medium block">
                      {lang === "DE" ? "FRÜHERE ERFAHRUNG · SELL-SIDE M&A" : "PRIOR EXPERIENCE · SELL-SIDE M&A"}
                    </span>
                    <h4 className="font-serif text-[1.375rem] font-normal text-charcoal leading-snug pt-0.5">
                      Siemens Energy <span className="text-[#8F5E27] font-sans font-light mx-1" aria-hidden="true">→</span> Mutares
                    </h4>
                    <p className="font-sans text-[14px] font-medium text-charcoal/90 leading-snug">
                      {lang === "DE"
                        ? "Veräußerung des Geschäftsbereichs Heat Transfer Technology"
                        : "Sale of the Heat Transfer Technology business"}
                    </p>
                    <p className="font-sans text-[13.5px] text-[#525259] leading-relaxed">
                      {lang === "DE"
                        ? "Beratung als Mitglied des Corporate/M&A-Teams von Ashurst."
                        : "Advised as part of the Ashurst Corporate/M&A team."}
                    </p>
                  </div>

                  <div className="border-t border-charcoal/18 pt-4 space-y-1.5">
                    <span className="font-sans text-[10.5px] uppercase tracking-[0.14em] text-[#63636B] font-medium block">
                      {lang === "DE" ? "FRÜHERE ERFAHRUNG · BUY-SIDE M&A" : "PRIOR EXPERIENCE · BUY-SIDE M&A"}
                    </span>
                    <h4 className="font-serif text-[1.375rem] font-normal text-charcoal leading-snug pt-0.5">
                      FNZ <span className="text-[#8F5E27] font-sans font-light mx-1" aria-hidden="true">→</span> Fondsdepot Bank
                    </h4>
                    <p className="font-sans text-[14px] font-medium text-charcoal/90 leading-snug">
                      {lang === "DE"
                        ? "Erwerb der Fondsdepot Bank"
                        : "Acquisition of Fondsdepot Bank"}
                    </p>
                    <p className="font-sans text-[13.5px] text-[#525259] leading-relaxed">
                      {lang === "DE"
                        ? "Beratung als Mitglied des Corporate/M&A-Teams von Ashurst."
                        : "Advised as part of the Ashurst Corporate/M&A team."}
                    </p>
                  </div>
                </div>

                {/* Strategic Project: Catena-X */}
                <div className="border-t border-charcoal/18 pt-5 space-y-2">
                  <span className="font-sans text-[10.5px] uppercase tracking-[0.14em] text-[#63636B] font-medium block">
                    {lang === "DE"
                      ? "FRÜHERE ERFAHRUNG · TECHNOLOGIE / GOVERNANCE"
                      : "PRIOR EXPERIENCE · TECHNOLOGY / GOVERNANCE"}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                    <h4 className="font-serif text-[1.375rem] font-normal text-charcoal leading-snug">
                      Catena-X Automotive Network
                    </h4>
                    <span className="font-sans text-[13.5px] font-medium text-charcoal/85">
                      {lang === "DE"
                        ? "Datenökosystem der Automobilindustrie"
                        : "Automotive data ecosystem"}
                    </span>
                  </div>
                  <p className="font-sans text-[13.5px] text-[#525259] leading-relaxed max-w-[60ch]">
                    {lang === "DE"
                      ? "Beratung zu Teilen des Governance Frameworks, Use-Case-Frameworks und der vertraglichen Architektur für den Datenaustausch als Mitglied des Ashurst-Teams."
                      : "Advised on elements of the governance framework, use-case frameworks and contractual architecture for data exchange as part of the Ashurst team."}
                  </p>
                </div>
              </div>

              {/* Teaching Appointment — Quiet Editorial Line */}
              <div className="mt-10 pt-7 border-t border-charcoal/15 space-y-2">
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8F5E27] font-medium block">
                  {lang === "DE" ? "Lehrauftrag" : "Teaching"}
                </span>
                <p className="font-sans text-[15px] text-[#3A3A40] leading-[1.66] max-w-[58ch]">
                  {lang === "DE"
                    ? "Ich unterrichte am Berlin College of Business and Technology International Corporate and Tax Law und Private Law."
                    : "I teach International Corporate and Tax Law and Private Law at the Berlin College of Business and Technology."}
                </p>
              </div>

              {/* Core Credentials */}
              <div className="mt-8 space-y-2">
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#63636B] font-medium block">
                  {lang === "DE" ? "Fokus & Qualifikation" : "Focus & Credentials"}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-sans text-[13px] text-[#525259]">
                  <span>Rechtsanwalt (Germany)</span>
                  <span className="text-charcoal/25" aria-hidden="true">·</span>
                  <span>Founder, Varda Legal</span>
                  <span className="text-charcoal/25" aria-hidden="true">·</span>
                  <span>Corporate & M&A</span>
                  <span className="text-charcoal/25" aria-hidden="true">·</span>
                  <span>Based in Munich</span>
                </div>
              </div>

              {/* Calm Invitation / Direct Consultation */}
              <div className="mt-10 pt-8 border-t border-charcoal/15 space-y-5">
                <p className="font-serif text-[1.35rem] sm:text-[1.5rem] font-normal text-charcoal leading-snug max-w-[40ch]">
                  {lang === "DE"
                    ? "Wenn Sie vor einer wichtigen unternehmerischen Entscheidung stehen, lassen Sie uns darüber sprechen."
                    : "If you are facing an important business decision, let's discuss it."}
                </p>
                <div>
                  <button
                    onClick={() => handleNavigateToConsult(lang === "DE" ? "Erstgespräch vereinbaren" : "Book a conversation")}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[44px] bg-charcoal text-paper-light font-sans text-[13px] font-medium tracking-[0.04em] hover:bg-[#8F5E27] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2 focus-visible:ring-offset-paper-light"
                  >
                    <span>{lang === "DE" ? "Erstgespräch vereinbaren" : "Book a conversation"}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            SECTION G — CONTACT / UNIFIED EDITORIAL INVITATION (~70% Photo Weight)
            ========================================================================= */}
        <section id="letsgo" aria-labelledby="contact-heading" className="scroll-mt-24 py-16 md:py-20 lg:py-24 relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-white [box-shadow:0_0_0_100vmax_#FFFFFF] [clip-path:inset(0_-100vmax)]" />
          <div id="kontakt" className="scroll-mt-24" />

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,295px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,330px)_minmax(0,1fr)] gap-10 lg:gap-14 xl:gap-20 items-start">

            {/* Left: Modest Unframed Contact Portrait (gazing right toward contact action) */}
            <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-none mx-auto lg:mx-0">
              <div className="w-full aspect-[4/5] bg-[#EAE6DE] overflow-hidden">
                <picture className="block w-full h-full">
                  <source
                    type="image/webp"
                    srcSet={`${vardaContactCashmere640} 640w, ${vardaContactCashmere1122} 1122w`}
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 320px, (max-width: 1279px) 295px, 330px"
                  />
                  <img
                    src={vardaContactCashmereImage}
                    alt={
                      lang === "DE"
                        ? "Dr. Konstantin Filbinger"
                        : "Dr Konstantin Filbinger"
                    }
                    width={1122}
                    height={1402}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_18%] block"
                    referrerPolicy="no-referrer"
                  />
                </picture>
              </div>
            </div>

            {/* Right: Unified Editorial Contact Block — Email Action as Primary Functional Focus */}
            <div className="max-w-xl">
              <div className="space-y-4">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
                  {staticContentData[lang].contactSecNum.replace(/^\d+\s*\/\s*/, "")}
                </p>
                <h2 id="contact-heading" className="font-serif text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-normal tracking-[-0.02em] text-charcoal leading-[1.1] text-balance">
                  {d.letsgo.subtitle}
                </h2>
                <p className="font-sans text-[15.5px] sm:text-[16px] text-[#3A3A40] leading-[1.68] max-w-[48ch] pt-1">
                  {lang === "DE"
                    ? "Mandatsanfragen prüfe ich immer persönlich. Lassen Sie uns unkompliziert über Ihr Vorhaben sprechen."
                    : "I review all inbound inquiries personally. Let's arrange a straightforward call to map out the next steps for your project."}
                </p>
              </div>

              {/* Primary Email Contact Action */}
              <div className="mt-9 pt-8 border-t border-charcoal/15 space-y-2.5">
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8F5E27] font-medium block">
                  {d.letsgo.emailTitle}
                </span>
                <div>
                  <a
                    href="mailto:info@vardalegal.com"
                    className="group inline-flex items-baseline gap-2.5 font-serif text-[1.75rem] sm:text-[2.25rem] font-normal text-charcoal hover:text-[#8F5E27] border-b border-charcoal/45 hover:border-[#8F5E27] pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-4 break-all"
                  >
                    <span>info[at]vardalegal.com</span>
                    <ArrowUpRight className="w-5 h-5 shrink-0 translate-y-0.5 text-charcoal/55 group-hover:text-[#8F5E27] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
                <p className="font-sans text-[14px] text-[#525259] leading-relaxed max-w-[46ch] pt-1">
                  {lang === "DE"
                    ? "Senden Sie uns Ihre Anfrage direkt per E-Mail. Wir antworten in der Regel innerhalb von 24 Stunden."
                    : "Send us your inquiry directly via email. We typically respond within 24 hours."}
                </p>
              </div>

              {/* Alternative Direct Contact Channels (Phone & WhatsApp) */}
              <div className="mt-7 pt-6 border-t border-charcoal/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#63636B] font-medium block">
                    {sc.contactPhoneLabel}
                  </span>
                  <a
                    href={sc.contactPhoneHref}
                    className="inline-flex items-baseline font-sans text-[16px] font-medium text-charcoal hover:text-[#8F5E27] border-b border-charcoal/25 hover:border-[#8F5E27] pb-0.5 transition-colors tabular-nums whitespace-nowrap min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-4"
                  >
                    {sc.contactPhoneDisplay}
                  </a>
                </div>

                <div className="space-y-1.5">
                  <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#63636B] font-medium block">
                    {sc.contactWhatsappLabel}
                  </span>
                  <a
                    href={sc.contactWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-1.5 font-sans text-[16px] font-medium text-charcoal hover:text-[#8F5E27] border-b border-charcoal/25 hover:border-[#8F5E27] pb-0.5 transition-colors tabular-nums whitespace-nowrap min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-4"
                  >
                    <span>{sc.contactWhatsappDisplay}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 translate-y-0.5 text-charcoal/45 group-hover:text-[#8F5E27] transition-colors" aria-hidden="true" />
                  </a>
                  <p className="font-sans text-[12px] leading-[1.55] text-[#525259] pt-1 max-w-[36ch]">
                    {sc.contactWhatsappNotice}
                  </p>
                </div>
              </div>

              {/* Confidentiality Notice */}
              <p className="mt-6 font-sans text-[13.5px] text-[#525259] leading-[1.65] max-w-[50ch]">
                {sc.contactConfidentialityNote}
              </p>

              {/* Munich Office Address */}
              <div className="mt-7 pt-6 border-t border-charcoal/10 space-y-1.5">
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#63636B] font-medium block">
                  {d.letsgo.addressTitle}
                </span>
                <address className="not-italic font-sans text-[15.5px] sm:text-[16px] text-charcoal/90 leading-[1.6]">
                  Auenstraße 21 · 80469 München · Deutschland
                </address>
              </div>
            </div>

          </div>
        </section>
        
        </>
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-charcoal/12 bg-white py-14 md:py-16 text-[#3A3A40]">
        <div className="mx-auto max-w-7xl px-4 md:px-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            
            {/* Branding col */}
            <div className="space-y-4">
              <div className="font-display font-bold text-sm tracking-[0.22em] uppercase text-charcoal">VARDA LEGAL</div>
              <p className="text-[13.5px] text-[#525259] leading-[1.65] font-sans max-w-[30ch]">
                {sc.footerTagline}
              </p>
              {/* Language switch */}
              <div className="pt-1 flex items-center gap-2 font-sans text-[12px]">
                <span className="text-[#63636B] font-medium">{lang === "DE" ? "Sprache:" : "Language:"}</span>
                <button
                  type="button"
                  onClick={() => switchLanguage("DE")}
                  aria-pressed={lang === "DE"}
                  className={`px-1.5 py-1 min-h-[32px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] ${lang === "DE" ? "text-charcoal border-b border-[#8F5E27]" : "text-[#63636B] hover:text-charcoal"}`}
                >
                  DE
                </button>
                <span aria-hidden="true" className="text-charcoal/25">·</span>
                <button
                  type="button"
                  onClick={() => switchLanguage("EN")}
                  aria-pressed={lang === "EN"}
                  className={`px-1.5 py-1 min-h-[32px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] ${lang === "EN" ? "text-charcoal border-b border-[#8F5E27]" : "text-[#63636B] hover:text-charcoal"}`}
                >
                  EN
                </button>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-4">
              <div className="font-sans text-[11px] font-medium uppercase text-[#63636B] tracking-[0.16em]">
                {lang === "DE" ? "Navigation" : "Navigation"}
              </div>
              <ul className="space-y-2.5 font-sans text-[13.5px]">
                {staticContentData[lang].navLinks.map((navItem) => {
                  const isContractReviewLink =
                    navItem.href.includes("vertragspruefung") || navItem.href.includes("contract-review");
                  const hashIndex = navItem.href.indexOf("#");
                  const targetHash = hashIndex >= 0 ? navItem.href.slice(hashIndex) : "#home";

                  return (
                    <li key={navItem.href}>
                      <a
                        href={navItem.href}
                        onClick={(e) =>
                          isContractReviewLink
                            ? navigateToContractReview(e)
                            : navigateToWebsite(e, targetHash)
                        }
                        className="text-[#3A3A40] hover:text-[#8F5E27] transition-colors inline-block py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                      >
                        {navItem.label}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href={lang === "DE" ? "/#navigator" : "/en/#en/navigator"}
                    onClick={(e) => {
                      e.preventDefault();
                      const navUrl = lang === "DE" ? "/#navigator" : "/en/#en/navigator";
                      window.history.pushState(null, "", navUrl);
                      setCurrentView("navigator");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-[#8F5E27] hover:text-charcoal font-medium transition-colors inline-block py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                  >
                    Navigator
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="space-y-4">
              <div className="font-sans text-[11px] font-medium uppercase text-[#63636B] tracking-[0.16em]">
                {lang === "DE" ? "Kontakt" : "Contact"}
              </div>
              <dl className="space-y-3 font-sans text-[13.5px]">
                <div className="space-y-0.5">
                  <dt className="text-[11px] text-[#63636B]">{sc.contactEmailLabel}</dt>
                  <dd>
                    <a
                      href="mailto:info@vardalegal.com"
                      className="font-medium text-charcoal hover:text-[#8F5E27] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                    >
                      info[at]vardalegal.com
                    </a>
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[11px] text-[#63636B]">{sc.contactPhoneLabel}</dt>
                  <dd>
                    <a
                      href={sc.contactPhoneHref}
                      className="font-medium text-charcoal hover:text-[#8F5E27] transition-colors tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                    >
                      {sc.contactPhoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[11px] text-[#63636B]">{sc.contactWhatsappLabel}</dt>
                  <dd>
                    <a
                      href={sc.contactWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-baseline gap-1 font-medium text-charcoal hover:text-[#8F5E27] transition-colors tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                    >
                      <span>{sc.contactWhatsappDisplay}</span>
                      <ArrowUpRight className="w-3 h-3 text-charcoal/40 group-hover:text-[#8F5E27] translate-y-0.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div className="pt-1 text-[#525259] text-[13px] leading-[1.5]">
                  {sc.footerAddress}
                </div>
              </dl>
            </div>

            {/* Regulatory Bar Admission */}
            <div className="space-y-4">
              <div className="font-sans text-[11px] font-medium uppercase text-[#63636B] tracking-[0.16em]">
                {lang === "DE" ? "Rechtliches" : "Legal"}
              </div>
              <p className="font-sans text-[12.5px] text-[#525259] leading-[1.65]">
                {sc.footerBarNote}
              </p>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-charcoal/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[12.5px] font-sans text-[#525259]">
            <div>
              {sc.footerCopyright}
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setActiveLegalModal("impressum")}
                className="hover:text-charcoal transition-colors cursor-pointer bg-transparent border-none p-0 min-h-[32px] text-[12.5px] font-sans text-[#525259] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
              >
                Impressum
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal("datenschutz")}
                className="hover:text-charcoal transition-colors cursor-pointer bg-transparent border-none p-0 min-h-[32px] text-[12.5px] font-sans text-[#525259] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
              >
                Datenschutz
              </button>
            </div>
          </div>
        </div>
      </footer>

      </>}
      {/* Elegant, high-fashion legal notices modal */}
      <AnimatePresence>
        {activeLegalModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-charcoal/85 backdrop-blur-md"
            onClick={() => setActiveLegalModal(null)}
          >
            <motion.div 
              role="dialog"
              aria-modal="true"
              aria-label={activeLegalModal === "impressum" ? "Impressum" : lang === "DE" ? "Datenschutzerklärung" : "Privacy Policy"}
              initial={{ scale: 0.98, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, y: 16, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-hidden bg-[#FAF8F4] border border-charcoal/15 shadow-2xl text-charcoal flex flex-col font-sans"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-charcoal/10 bg-white">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F5E27]">
                  {lang === "DE" ? "Rechtliche Hinweise" : "Legal Declarations"}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveLegalModal(null)}
                  className="w-9 h-9 text-[#525259] hover:text-charcoal hover:bg-charcoal/5 rounded-full transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27]"
                  aria-label={lang === "DE" ? "Dialog schließen" : "Close modal"}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Core Content Scroll Area */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 select-text">
                {activeLegalModal === "impressum" ? (
                  lang === "DE" ? (
                    // IMPRESSUM DEUTSCH
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-serif text-3xl font-medium tracking-tight text-charcoal mb-4">Impressum</h2>
                        <p className="text-xs font-mono text-charcoal/40 uppercase tracking-widest">Angaben gemäß § 5 TMG / § 18 MStV</p>
                      </div>

                      <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed border-t border-charcoal/10 pt-4">
                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">1. Diensteanbieter</h3>
                          <p className="mt-1 font-serif text-base text-charcoal">
                            Varda Legal<br />
                            Dr. Konstantin Filbinger<br />
                            Auenstraße 21<br />
                            80469 München
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">2. Kontakt</h3>
                          <table className="mt-1 w-full text-sm font-mono text-charcoal/85 max-w-sm">
                            <tbody>
                              <tr>
                                <td className="py-1 w-24">E-Mail:</td>
                                <td className="py-1 font-semibold text-brand-red">info[at]vardalegal.com</td>
                              </tr>
                              <tr>
                                <td className="py-1">Web:</td>
                                <td className="py-1">www.vardalegal.com</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">3. Berufsbezeichnung und zuständige Kammer</h3>
                          <p className="mt-1">
                            Dr. Konstantin Filbinger ist in der Bundesrepublik Deutschland als Rechtsanwalt zugelassen und Mitglied der zuständigen Aufsichtsbehörde:
                          </p>
                          <p className="mt-2 bg-charcoal/5 p-3 rounded font-serif text-sm">
                            <strong>Rechtsanwaltskammer für den Oberlandesgerichtsbezirk München</strong><br />
                            Körperschaft des öffentlichen Rechts<br />
                            Tal 33, 80331 München<br />
                            Tel: +49 (0) 89 / 53 29 44-0<br />
                            Web: <a href="https://www.rak-muenchen.de" target="_blank" rel="noopener noreferrer" className="underline text-[#002f6c] hover:text-brand-red">www.rak-muenchen.de</a>
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">4. Berufsrechtliche Regelungen</h3>
                          <p className="mt-1">
                            Für in Deutschland zugelassene Rechtsanwälte gelten die folgenden maßgeblichen berufsrechtlichen Vorschriften:
                          </p>
                          <ul className="mt-2 list-disc pl-5 space-y-1 font-mono text-xs text-charcoal/70">
                            <li>Bundesrechtsanwaltsordnung (BRAO)</li>
                            <li>Berufsordnung für Rechtsanwälte (BORA)</li>
                            <li>Fachanwaltsordnung (FAO)</li>
                            <li>Rechtsanwaltsvergütungsgesetz (RVG)</li>
                            <li>Berufsregeln der Rechtsanwälte der Europäischen Union (CCBE)</li>
                          </ul>
                          <p className="mt-2 text-xs">
                            Diese Regelungen können auf der Website der Bundesrechtsanwaltskammer unter <a href="https://www.brak.de" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-red">www.brak.de</a> im Bereich „Berufsrecht“ eingesehen werden.
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">5. Berufshaftpflichtversicherung</h3>
                          <p className="mt-1">
                            Dialog Versicherung AG, Adenauerring 7, 81373 München.
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">6. Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
                          <p className="mt-1 font-serif">
                            Dr. Konstantin Filbinger<br />
                            Auenstraße 21, 80469 München
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // IMPRESSUM ENGLISH
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-serif text-3xl font-medium tracking-tight text-charcoal mb-4">Legal Information</h2>
                        <p className="text-xs font-mono text-charcoal/40 uppercase tracking-widest">Required disclosures according to § 5 TMG / § 18 MStV</p>
                      </div>

                      <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed border-t border-charcoal/10 pt-4">
                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">1. Service Provider</h3>
                          <p className="mt-1 font-serif text-base text-charcoal">
                            Varda Legal<br />
                            Dr. Konstantin Filbinger<br />
                            Auenstraße 21<br />
                            80469 Munich, Germany
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">2. Contact</h3>
                          <table className="mt-1 w-full text-sm font-mono text-charcoal/85 max-w-sm">
                            <tbody>
                              <tr>
                                <td className="py-1 w-24">Email:</td>
                                <td className="py-1 font-semibold text-brand-red">info[at]vardalegal.com</td>
                              </tr>
                              <tr>
                                <td className="py-1">Web:</td>
                                <td className="py-1">www.vardalegal.com</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">3. Admission & Competent Bar Association</h3>
                          <p className="mt-1">
                            Dr. Konstantin Filbinger is admitted as a German Attorney-at-Law (Rechtsanwalt) under the laws of the Federal Republic of Germany and is a member of the competent regulatory bar association:
                          </p>
                          <p className="mt-2 bg-charcoal/5 p-3 rounded font-serif text-sm">
                            <strong>Munich Bar Association (Rechtsanwaltskammer München)</strong><br />
                            Körperschaft des öffentlichen Rechts<br />
                            Tal 33, 80331 Munich, Germany<br />
                            Phone: +49 (0) 89 / 53 29 44-0<br />
                            Web: <a href="https://www.rak-muenchen.de" target="_blank" rel="noopener noreferrer" className="underline text-[#002f6c] hover:text-brand-red">www.rak-muenchen.de</a>
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">4. Professional Regulations</h3>
                          <p className="mt-1">
                            German Attorneys-at-Law are governed by the following relevant regulations:
                          </p>
                          <ul className="mt-2 list-disc pl-5 space-y-1 font-mono text-xs text-charcoal/70">
                            <li>Bundesrechtsanwaltsordnung (BRAO)</li>
                            <li>Berufsordnung für Rechtsanwälte (BORA)</li>
                            <li>Fachanwaltsordnung (FAO)</li>
                            <li>Rechtsanwaltsvergütungsgesetz (RVG)</li>
                            <li>CCBE Code of Conduct (for lawyers in the EU)</li>
                          </ul>
                          <p className="mt-2 text-xs">
                            Access to these legislative acts is available on the website of the German Federal Bar (Bundesrechtsanwaltskammer) at <a href="https://www.brak.de" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-red">www.brak.de</a> under the category "Berufsrecht".
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">5. Professional Liability Insurance</h3>
                          <p className="mt-1">
                            Dialog Versicherung AG, Adenauerring 7, 81373 München.
                          </p>
                        </div>

                        <div>
                          <h3 className="font-bold text-charcoal uppercase tracking-wider text-[11px] font-mono">6. Person Responsible for Content pursuant to § 18 (2) MStV</h3>
                          <p className="mt-1 font-serif">
                            Dr. Konstantin Filbinger<br />
                            Auenstraße 21, 80469 Munich, Germany
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                ) : (
                  lang === "DE" ? (
                    // DATENSCHUTZERKLÄRUNG DEUTSCH
                    <article className="space-y-8 max-w-[66ch] font-sans text-[14.5px] text-[#2C2C32] leading-[1.68]">
                      <header className="space-y-2 pb-5 border-b border-charcoal/12">
                        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
                          Datenschutz &amp; DSGVO
                        </p>
                        <h2 className="font-serif text-[2rem] font-normal tracking-[-0.015em] text-charcoal leading-[1.15]">
                          Datenschutzerklärung
                        </h2>
                      </header>

                      <section className="space-y-3">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          1. Verantwortlicher
                        </h3>
                        <p>
                          Verantwortlicher für die Verarbeitung personenbezogener Daten im Zusammenhang mit dieser Website ist:
                        </p>
                        <address className="not-italic text-charcoal/90 leading-[1.65]">
                          Dr. Konstantin Filbinger<br />
                          Varda Legal<br />
                          Auenstraße 21<br />
                          80469 München<br />
                          Deutschland
                        </address>
                        <p className="leading-[1.7]">
                          E-Mail:{" "}
                          <a
                            href="mailto:info@vardalegal.com"
                            className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                          >
                            info[at]vardalegal.com
                          </a>
                          <br />
                          Telefon:{" "}
                          <a
                            href={sc.contactPhoneHref}
                            className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                          >
                            {sc.contactPhoneDisplay}
                          </a>
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          2. Bereitstellung der Website und Hosting
                        </h3>
                        <p>Unsere Website wird bei IONOS gehostet.</p>
                        <p>
                          Beim Aufruf unserer Website werden technisch erforderliche Informationen verarbeitet, um die Website bereitzustellen und ihren sicheren und zuverlässigen Betrieb zu gewährleisten.
                        </p>
                        <p>
                          Hierzu können insbesondere die IP-Adresse des anfragenden Endgeräts, Datum und Uhrzeit des Zugriffs, die aufgerufene Website oder Datei, Informationen zum verwendeten Browser und Betriebssystem sowie die zuvor aufgerufene Website gehören.
                        </p>
                        <p>
                          Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der sicheren, stabilen und technisch zuverlässigen Bereitstellung unserer Website.
                        </p>
                        <p>
                          Bei unserem Hosting-Tarif bei IONOS (Vertragsabschluss ab dem 18. September 2025) werden IP-Adressen in den Server-Logdateien nach Angaben des Anbieters nicht anonymisiert; die Speicherdauer der Server-Logdateien beträgt grundsätzlich 7 Tage.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          3. Technische Funktionen und Reichweitenmessung
                        </h3>
                        <p>
                          Zur statistischen Auswertung der Website-Nutzung ist IONOS WebAnalytics aktiviert. Nach Angaben von IONOS arbeitet der Dienst ohne Cookies; die IP-Adresse wird unmittelbar nach der Übermittlung anonymisiert und ausschließlich ohne Personenbezug zur allgemeinen geografischen Herkunftsbestimmung genutzt. Ausgewertet werden können insbesondere die zuvor besuchte Website (Referrer), die aufgerufene Seite oder Datei, Browsertyp und -version, Betriebssystem, Gerätetyp, Zugriffszeitpunkt sowie die anonymisierte geografische Angabe. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der datensparsamen technischen Analyse und Optimierung unseres Website-Angebots.
                        </p>
                        <p>
                          Diese Website bindet Schriftarten (Inter, JetBrains Mono, Playfair Display, Outfit) über Google Fonts (fonts.googleapis.com) ein. Beim Aufruf einer Seite stellt Ihr Browser eine Verbindung zu Servern von Google her, wobei insbesondere Ihre IP-Adresse und technische Abrufinformationen übermittelt werden können.
                        </p>
                        <p>
                          Im Frontend-Code dieser Website werden keine eigenen Cookies, kein localStorage, kein sessionStorage, kein IndexedDB und keine weiteren Analyse- oder Tracking-Skripte eingesetzt.
                        </p>
                        <p>
                          Der Varda Navigator verarbeitet Ihre Eingaben und die daraus abgeleiteten Orientierungsergebnisse ausschließlich lokal im Arbeitsspeicher Ihres Browsers. Es erfolgt keine Übermittlung an einen Server, keine dauerhafte Speicherung und keine Protokollierung. Auch das optionale Handover-Formular im Varda Navigator überträgt derzeit keine Daten an einen Server oder per E-Mail; beim Absenden wird stattdessen zum Kontaktbereich dieser Website navigiert.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          4. Kontaktaufnahme per E-Mail, Telefon und WhatsApp
                        </h3>
                        <p>
                          Wenn Sie per E-Mail, telefonisch oder über WhatsApp mit uns Kontakt aufnehmen, verarbeiten wir die von Ihnen mitgeteilten personenbezogenen Daten zur Bearbeitung Ihrer Anfrage und gegebenenfalls zur Anbahnung eines Mandats.
                        </p>
                        <p>
                          Hierzu können insbesondere Ihr Name, Ihre Kontaktdaten, Unternehmensangaben sowie der Inhalt Ihrer Kommunikation gehören.
                        </p>
                        <p>
                          Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, soweit sie der Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage dient oder für die Erfüllung eines Vertrags mit Ihnen erforderlich ist.
                        </p>
                        <p>
                          In anderen Fällen erfolgt die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der Bearbeitung geschäftlicher Anfragen und der Organisation unserer anwaltlichen Tätigkeit.
                        </p>
                        <p>
                          Soweit die Verarbeitung zur Erfüllung gesetzlicher Verpflichtungen erforderlich ist, erfolgt sie auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO.
                        </p>
                        <p>
                          Die Bereitstellung Ihrer Daten erfolgt grundsätzlich freiwillig. Ohne die für die Bearbeitung Ihrer Anfrage erforderlichen Informationen können wir diese gegebenenfalls nicht oder nicht vollständig bearbeiten.
                        </p>
                        <p>
                          Für die anschließende Verarbeitung personenbezogener Daten im Rahmen eines Mandats können ergänzende Datenschutzinformationen zur Verfügung gestellt werden.
                        </p>

                        <div className="pt-4 space-y-3">
                          <h4 className="font-serif text-[1.08rem] font-normal text-charcoal leading-snug">
                            Kontaktaufnahme über WhatsApp Business
                          </h4>
                          <p>
                            Für allgemeine Kontaktanfragen und Terminabstimmungen bieten wir Ihnen ergänzend die Möglichkeit der Kontaktaufnahme über WhatsApp Business an. Anbieter des Dienstes ist WhatsApp Ireland Limited.
                          </p>
                          <p>
                            Bei der Nutzung des Dienstes können insbesondere Telefonnummern, Kommunikationsdaten und technische Nutzungsdaten durch WhatsApp verarbeitet werden. WhatsApp verarbeitet personenbezogene Daten je nach Verarbeitungsvorgang sowohl in eigener Verantwortlichkeit als auch im Rahmen seiner Auftragsverarbeitungsbedingungen.
                          </p>
                          <p>
                            Dabei können personenbezogene Daten auch außerhalb des Europäischen Wirtschaftsraums, insbesondere in den USA, verarbeitet werden.
                          </p>
                          <p>
                            Nach den Vertrags- und Datenschutzinformationen von WhatsApp kommen hierfür insbesondere der EU-US Data Privacy Framework sowie gegebenenfalls weitere datenschutzrechtlich vorgesehene Übermittlungsmechanismen, etwa EU-Standardvertragsklauseln, zur Anwendung.
                          </p>
                          <p>
                            Weitere Informationen finden Sie in den Datenschutzinformationen und Vertragsbedingungen von WhatsApp:
                          </p>
                          <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                            <li>
                              Datenschutzinformationen:{" "}
                              <a
                                href="https://www.whatsapp.com/legal/privacy-policy-eea"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                              >
                                https://www.whatsapp.com/legal/privacy-policy-eea
                              </a>
                            </li>
                            <li>
                              Auftragsverarbeitungsbedingungen:{" "}
                              <a
                                href="https://www.whatsapp.com/legal/business-data-processing-terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                              >
                                https://www.whatsapp.com/legal/business-data-processing-terms
                              </a>
                            </li>
                            <li>
                              Regelungen zu internationalen Datenübermittlungen:{" "}
                              <a
                                href="https://www.whatsapp.com/legal/business-data-transfer-addendum"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                              >
                                https://www.whatsapp.com/legal/business-data-transfer-addendum
                              </a>
                            </li>
                          </ul>
                          <p>
                            Die Nutzung von WhatsApp ist freiwillig. Sie können uns alternativ jederzeit per E-Mail oder telefonisch kontaktieren.
                          </p>
                          <p>
                            Bitte nutzen Sie WhatsApp ausschließlich für allgemeine Kontaktanfragen und Terminabstimmungen. Die Übermittlung vertraulicher Informationen oder Mandatsunterlagen stimmen Sie bitte vorab mit uns ab.
                          </p>
                        </div>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          5. Empfänger personenbezogener Daten und Drittlandübermittlungen
                        </h3>
                        <p>
                          Personenbezogene Daten können an technische Dienstleister übermittelt werden, soweit dies für die Bereitstellung unserer Website, die Kommunikation oder die Bearbeitung Ihrer Anfrage erforderlich ist.
                        </p>
                        <p>
                          Hierzu gehören insbesondere die Anbieter unserer Hosting- und E-Mail-Dienste sowie, bei Nutzung dieses Kontaktkanals, WhatsApp Business. Zudem erfolgt beim Laden der eingebundenen Webfonts (Abschnitt 3) ein Abruf über Google Fonts.
                        </p>
                        <p>
                          Soweit Dienstleister personenbezogene Daten in unserem Auftrag verarbeiten, erfolgt dies auf Grundlage einer Vereinbarung zur Auftragsverarbeitung gemäß Art. 28 DSGVO.
                        </p>
                        <p>
                          Darüber hinaus kann eine Übermittlung personenbezogener Daten erfolgen, soweit hierfür eine gesetzliche Verpflichtung oder eine andere einschlägige datenschutzrechtliche Rechtsgrundlage besteht.
                        </p>
                        <p>
                          Bei der Verarbeitung personenbezogener Daten außerhalb des Europäischen Wirtschaftsraums gelten die besonderen Anforderungen der Art. 44 ff. DSGVO. Die für WhatsApp Business relevanten Informationen finden Sie in Abschnitt 4.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          6. Speicherdauer
                        </h3>
                        <p>
                          Wir speichern personenbezogene Daten grundsätzlich nur so lange, wie dies für die jeweiligen Verarbeitungszwecke erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.
                        </p>
                        <p>
                          Daten aus Kontaktanfragen werden grundsätzlich für die Dauer der Bearbeitung der Anfrage und gegebenenfalls der anschließenden Mandatsanbahnung verarbeitet. Anfragen per E-Mail, Telefon oder WhatsApp, die nicht zu einem Mandatsverhältnis führen, werden grundsätzlich 3 Monate nach abschließender Bearbeitung gelöscht.
                        </p>
                        <p>
                          Eine darüber hinausgehende Speicherung kann insbesondere zur Erfüllung gesetzlicher Pflichten oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich sein.
                        </p>
                        <p>
                          Die Speicherdauer der Server-Logdateien bei IONOS beträgt grundsätzlich 7 Tage (Abschnitt 2). Die betreffenden Daten werden gelöscht, sobald der jeweilige Verarbeitungszweck entfallen ist und keine weitere Rechtsgrundlage für ihre Speicherung besteht.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          7. Ihre Rechte
                        </h3>
                        <p>Unter den jeweiligen gesetzlichen Voraussetzungen stehen Ihnen insbesondere folgende Rechte zu:</p>
                        <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                          <li>Auskunft über die Verarbeitung Ihrer personenbezogenen Daten (Art. 15 DSGVO).</li>
                          <li>Berichtigung unrichtiger und Vervollständigung unvollständiger Daten (Art. 16 DSGVO).</li>
                          <li>Löschung Ihrer personenbezogenen Daten (Art. 17 DSGVO).</li>
                          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO).</li>
                          <li>Datenübertragbarkeit (Art. 20 DSGVO), insbesondere bei automatisierter Verarbeitung auf Grundlage einer Einwilligung oder eines Vertrags.</li>
                          <li>Widerspruch gegen bestimmte Verarbeitungen Ihrer personenbezogenen Daten (Art. 21 DSGVO).</li>
                        </ul>
                        <p>
                          Soweit eine Verarbeitung auf Ihrer Einwilligung beruht, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt.
                        </p>
                        <p>
                          Zur Ausübung Ihrer Rechte können Sie sich an{" "}
                          <a
                            href="mailto:info@vardalegal.com"
                            className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                          >
                            info[at]vardalegal.com
                          </a>{" "}
                          wenden.
                        </p>
                        <p>
                          Sie haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren (Art. 77 DSGVO).
                        </p>
                      </section>

                      <section
                        aria-labelledby="widerspruchsrecht-heading"
                        className="border-l-2 border-[#8F5E27] bg-paper-light/80 pl-5 pr-5 py-5 space-y-3"
                      >
                        <h3
                          id="widerspruchsrecht-heading"
                          className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug"
                        >
                          8. Gesonderter Hinweis zum Widerspruchsrecht
                        </h3>
                        <p className="text-charcoal/90">
                          Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch einzulegen, soweit diese auf Art. 6 Abs. 1 lit. e oder lit. f DSGVO beruht.
                        </p>
                        <p className="text-charcoal/90">
                          Im Falle Ihres Widerspruchs werden wir die betreffenden Daten nicht mehr verarbeiten, es sei denn, es bestehen zwingende schutzwürdige Gründe, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
                        </p>
                        <p className="text-charcoal/90">
                          Soweit personenbezogene Daten zu Zwecken der Direktwerbung verarbeitet werden, können Sie dieser Verarbeitung jederzeit ohne Angabe von Gründen widersprechen.
                        </p>
                      </section>
                    </article>
                  ) : (
                    // PRIVACY POLICY ENGLISH
                    <article className="space-y-8 max-w-[66ch] font-sans text-[14.5px] text-[#2C2C32] leading-[1.68]">
                      <header className="space-y-2 pb-5 border-b border-charcoal/12">
                        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F5E27]">
                          Data Protection &amp; GDPR
                        </p>
                        <h2 className="font-serif text-[2rem] font-normal tracking-[-0.015em] text-charcoal leading-[1.15]">
                          Privacy Policy
                        </h2>
                      </header>

                      <section className="space-y-3">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          1. Data Controller
                        </h3>
                        <p>
                          The controller responsible for the processing of personal data in connection with this website is:
                        </p>
                        <address className="not-italic text-charcoal/90 leading-[1.65]">
                          Dr. Konstantin Filbinger<br />
                          Varda Legal<br />
                          Auenstraße 21<br />
                          80469 Munich<br />
                          Germany
                        </address>
                        <p className="leading-[1.7]">
                          Email:{" "}
                          <a
                            href="mailto:info@vardalegal.com"
                            className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                          >
                            info[at]vardalegal.com
                          </a>
                          <br />
                          Phone:{" "}
                          <a
                            href={sc.contactPhoneHref}
                            className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                          >
                            {sc.contactPhoneDisplay}
                          </a>
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          2. Website Operation and Hosting
                        </h3>
                        <p>Our website is hosted by IONOS.</p>
                        <p>
                          When you visit our website, technically necessary information is processed to provide the website and ensure its secure and reliable operation.
                        </p>
                        <p>
                          This may include the IP address of the requesting device, the date and time of access, the webpage or file requested, information about the browser and operating system used, and the previously visited website.
                        </p>
                        <p>
                          Processing is based on Article 6(1)(f) GDPR. Our legitimate interest lies in providing a secure, stable and technically reliable website.
                        </p>
                        <p>
                          Under our IONOS hosting plan (concluded from 18 September 2025 onwards), IP addresses in server log files are, according to the provider, not anonymised; server log files are generally retained for 7 days.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          3. Technical Functions and Website Analytics
                        </h3>
                        <p>
                          IONOS WebAnalytics is enabled for statistical analysis of website usage. According to IONOS, this service operates without cookies; the IP address is anonymised immediately upon transmission and used solely without personal reference to determine the general geographic region of access. Metrics evaluated may include the referrer (previously visited website), requested page or file, browser type and version, operating system, device type, time of access, and anonymised location data. Processing is based on Article 6(1)(f) GDPR; our legitimate interest lies in privacy-friendly technical analysis and optimisation of our website.
                        </p>
                        <p>
                          This website loads webfonts (Inter, JetBrains Mono, Playfair Display, Outfit) via Google Fonts (fonts.googleapis.com). When you access a page, your browser establishes a connection to Google servers, which may transmit your IP address and technical request information.
                        </p>
                        <p>
                          The frontend source code of this website does not set cookies, localStorage, sessionStorage or IndexedDB entries, and does not include additional analytics or tracking scripts.
                        </p>
                        <p>
                          The Varda Navigator processes your inputs and resulting orientation outputs exclusively locally in your browser memory. No data is transmitted to a server, persistently stored or logged. The optional handover form in the Varda Navigator currently does not transmit data to any server or email address; submitting it navigates to the contact section of this website.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          4. Contact by Email, Telephone and WhatsApp
                        </h3>
                        <p>
                          If you contact us by email, telephone or WhatsApp, we process the personal data you provide to respond to your enquiry and, where applicable, to take steps towards establishing an engagement.
                        </p>
                        <p>
                          This may include your name, contact details, company information and the content of your communications.
                        </p>
                        <p>
                          Processing is based on Article 6(1)(b) GDPR where it is necessary to take pre-contractual steps at your request or to perform a contract with you.
                        </p>
                        <p>
                          In other cases, processing is based on Article 6(1)(f) GDPR. Our legitimate interest lies in responding to business enquiries and organising our legal practice.
                        </p>
                        <p>
                          Where processing is necessary to comply with legal obligations, it is based on Article 6(1)(c) GDPR.
                        </p>
                        <p>
                          Providing your personal data is generally voluntary. Without the information necessary to process your enquiry, we may be unable to respond to it fully or at all.
                        </p>
                        <p>
                          Additional privacy information may be provided for the subsequent processing of personal data in connection with a legal engagement.
                        </p>

                        <div className="pt-4 space-y-3">
                          <h4 className="font-serif text-[1.08rem] font-normal text-charcoal leading-snug">
                            Contact via WhatsApp Business
                          </h4>
                          <p>
                            We additionally offer WhatsApp Business as a means of making general enquiries and arranging appointments. The service is provided by WhatsApp Ireland Limited.
                          </p>
                          <p>
                            When using this service, WhatsApp may process personal data, including telephone numbers, communication data and technical usage information. Depending on the relevant processing activity, WhatsApp processes personal data both as an independent controller and under its data processing terms.
                          </p>
                          <p>
                            Personal data may also be processed outside the European Economic Area, particularly in the United States.
                          </p>
                          <p>
                            According to WhatsApp&apos;s contractual and privacy documentation, relevant transfer mechanisms include the EU-US Data Privacy Framework and, where applicable, other legally recognised safeguards, such as the EU Standard Contractual Clauses.
                          </p>
                          <p>
                            Further information is available in WhatsApp&apos;s privacy and contractual documentation:
                          </p>
                          <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                            <li>
                              Privacy Policy:{" "}
                              <a
                                href="https://www.whatsapp.com/legal/privacy-policy-eea"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                              >
                                https://www.whatsapp.com/legal/privacy-policy-eea
                              </a>
                            </li>
                            <li>
                              Business Data Processing Terms:{" "}
                              <a
                                href="https://www.whatsapp.com/legal/business-data-processing-terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                              >
                                https://www.whatsapp.com/legal/business-data-processing-terms
                              </a>
                            </li>
                            <li>
                              International Data Transfer Addendum:{" "}
                              <a
                                href="https://www.whatsapp.com/legal/business-data-transfer-addendum"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                              >
                                https://www.whatsapp.com/legal/business-data-transfer-addendum
                              </a>
                            </li>
                          </ul>
                          <p>
                            The use of WhatsApp is voluntary. You may alternatively contact us by email or telephone at any time.
                          </p>
                          <p>
                            Please use WhatsApp solely for general enquiries and appointment arrangements. Please contact us in advance to arrange the transmission of confidential information or engagement-related documents.
                          </p>
                        </div>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          5. Recipients of Personal Data and International Transfers
                        </h3>
                        <p>
                          Personal data may be disclosed to technical service providers where necessary to operate our website, communicate with you or process your enquiry.
                        </p>
                        <p>
                          This includes, in particular, our hosting and email service providers and, where this contact channel is used, WhatsApp Business. Webfonts embedded on this website are additionally retrieved via Google Fonts (Section 3).
                        </p>
                        <p>
                          Where service providers process personal data on our behalf, they do so under a data processing agreement pursuant to Article 28 GDPR.
                        </p>
                        <p>
                          Personal data may also be disclosed where required by law or where another applicable legal basis for processing exists.
                        </p>
                        <p>
                          Processing of personal data outside the European Economic Area is subject to the specific requirements of Articles 44 et seq. GDPR. Relevant information concerning WhatsApp Business is provided in Section 4.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          6. Data Retention
                        </h3>
                        <p>
                          We generally retain personal data only for as long as necessary for the relevant processing purposes or to comply with statutory retention obligations.
                        </p>
                        <p>
                          Personal data obtained through contact enquiries is generally processed for the duration of the enquiry and, where applicable, the subsequent steps towards establishing a legal engagement. Enquiries submitted by email, telephone or WhatsApp that do not lead to a legal engagement are generally deleted 3 months after final handling.
                        </p>
                        <p>
                          Further retention may be necessary, particularly to comply with legal obligations or to establish, exercise or defend legal claims.
                        </p>
                        <p>
                          Server log files at IONOS are generally retained for 7 days (Section 2). The relevant data is deleted once the applicable processing purpose has ceased and no further legal basis for retention exists.
                        </p>
                      </section>

                      <section className="space-y-3 pt-5 border-t border-charcoal/10">
                        <h3 className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug">
                          7. Your Rights
                        </h3>
                        <p>Subject to the applicable statutory requirements, you have the following rights:</p>
                        <ul className="list-disc pl-5 space-y-1.5 text-[14px]">
                          <li>Access to information concerning the processing of your personal data (Article 15 GDPR).</li>
                          <li>Rectification of inaccurate personal data and completion of incomplete data (Article 16 GDPR).</li>
                          <li>Erasure of your personal data (Article 17 GDPR).</li>
                          <li>Restriction of processing (Article 18 GDPR).</li>
                          <li>Data portability (Article 20 GDPR), particularly where automated processing is based on consent or a contract.</li>
                          <li>Objection to certain processing of your personal data (Article 21 GDPR).</li>
                        </ul>
                        <p>
                          Where processing is based on your consent, you may withdraw that consent at any time with effect for the future. This does not affect the lawfulness of processing carried out before withdrawal.
                        </p>
                        <p>
                          To exercise your rights, please contact{" "}
                          <a
                            href="mailto:info@vardalegal.com"
                            className="underline decoration-charcoal/35 underline-offset-4 text-charcoal hover:text-[#8F5E27] hover:decoration-[#8F5E27] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F5E27] focus-visible:ring-offset-2"
                          >
                            info[at]vardalegal.com
                          </a>
                          .
                        </p>
                        <p>
                          You also have the right to lodge a complaint with a data protection supervisory authority (Article 77 GDPR).
                        </p>
                      </section>

                      <section
                        aria-labelledby="right-to-object-heading"
                        className="border-l-2 border-[#8F5E27] bg-paper-light/80 pl-5 pr-5 py-5 space-y-3"
                      >
                        <h3
                          id="right-to-object-heading"
                          className="font-serif text-[1.25rem] font-normal text-charcoal leading-snug"
                        >
                          8. Separate Notice Concerning Your Right to Object
                        </h3>
                        <p className="text-charcoal/90">
                          You have the right to object at any time, on grounds relating to your particular situation, to the processing of your personal data where such processing is based on Article 6(1)(e) or (f) GDPR.
                        </p>
                        <p className="text-charcoal/90">
                          If you object, we will no longer process the relevant personal data unless there are compelling legitimate grounds for the processing which override your interests, rights and freedoms, or the processing is necessary to establish, exercise or defend legal claims.
                        </p>
                        <p className="text-charcoal/90">
                          Where personal data is processed for direct marketing purposes, you may object to such processing at any time without providing reasons.
                        </p>
                      </section>
                    </article>
                  )
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 border-t border-charcoal/10 bg-white flex justify-end font-mono text-[9px] uppercase tracking-widest text-[#002f6c]/60">
                <span>Varda Legal Office • Munich</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

