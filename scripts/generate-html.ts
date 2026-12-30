import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import EditorialHome from "../src/EditorialHome.tsx";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  siteMetadata,
  buildJsonLdSchema,
  renderStaticHtmlForLanguage,
  contractReviewMetadata,
  buildContractReviewJsonLdSchema,
  renderContractReviewStaticHtmlForLanguage,
  VardaPageMetadata
} from '../src/staticContent.ts';

const __filename = fileURLToPath(import.meta.url);
const rootDir = path.resolve(path.dirname(__filename), '..');

function renderHtmlDocument(
  meta: VardaPageMetadata,
  schema: object,
  staticBodyHtml: string
): string {
  return `<!doctype html>
<html lang="${meta.htmlLang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- Primary SEO Metadata -->
    <title>${meta.title}</title>
    <meta name="title" content="${meta.title}" />
    <meta name="description" content="${meta.description}" />
    <link rel="canonical" href="${meta.canonicalUrl}" />
    <link rel="alternate" hreflang="de" href="${meta.hreflangDe}" />
    <link rel="alternate" hreflang="en" href="${meta.hreflangEn}" />
    <link rel="alternate" hreflang="x-default" href="${meta.hreflangXDefault}" />

    <!-- Open Graph / Facebook -->
    <meta property="og:site_name" content="Varda Legal" />
    <meta property="og:title" content="${meta.title}" />
    <meta property="og:description" content="${meta.description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${meta.canonicalUrl}" />
    <meta property="og:image" content="${meta.ogImageUrl}" />
    <meta property="og:image:width" content="${meta.ogImageWidth}" />
    <meta property="og:image:height" content="${meta.ogImageHeight}" />
    <meta property="og:image:alt" content="${meta.ogImageAlt}" />
    <meta property="og:locale" content="${meta.ogLocale}" />
    <meta property="og:locale:alternate" content="${meta.ogLocaleAlternate}" />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${meta.title}" />
    <meta name="twitter:description" content="${meta.description}" />
    <meta name="twitter:image" content="${meta.ogImageUrl}" />
    <meta name="twitter:image:alt" content="${meta.ogImageAlt}" />

    <!-- Structured Data (JSON-LD) -->
    <script id="ld-json-schema" type="application/ld+json">
${JSON.stringify(schema, null, 2)}
    </script>
  </head>
  <body>
    <!-- 
      Pre-rendered Semantic Fallback Container for Search Engine Crawlers & Non-JS Clients.
      When React initializes, React mounts into #root and renders the full interactive application.
      This ensures search engine bots (Googlebot, Bingbot), AI indexing crawlers (GPTBot, ClaudeBot, PerplexityBot) 
      and Lynx/curl see full verbatim textual content, headings, and credentials in the initial HTTP response.
    -->
    <div id="root">
      ${staticBodyHtml}
    </div>

    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
}

function generateHtml(lang: 'DE' | 'EN'): string {
  return renderHtmlDocument(
    siteMetadata[lang],
    buildJsonLdSchema(lang),
    lang === "DE"
      ? renderToStaticMarkup(createElement(EditorialHome, {onLegal: () => {}}))
      : renderStaticHtmlForLanguage(lang)
  );
}

function generateContractReviewHtml(lang: 'DE' | 'EN'): string {
  return renderHtmlDocument(
    contractReviewMetadata[lang],
    buildContractReviewJsonLdSchema(lang),
    renderContractReviewStaticHtmlForLanguage(lang)
  );
}

function writeHtmlFile(relativeParts: string[], html: string, label: string) {
  const targetPath = path.resolve(rootDir, ...relativeParts);
  const targetDir = path.dirname(targetPath);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(targetPath, html, 'utf-8');
  console.log(`✓ Generated ${label} at`, targetPath);
}

function build() {
  console.log('Generating pre-rendered bilingual HTML files...');

  // 1. Generate German index.html (root: https://vardalegal.com/)
  writeHtmlFile(['index.html'], generateHtml('DE'), 'German index.html');

  // 2. Generate English en/index.html (subfolder: https://vardalegal.com/en/)
  writeHtmlFile(['en', 'index.html'], generateHtml('EN'), 'English en/index.html');

  // 3. Generate German vertragspruefung/index.html (https://vardalegal.com/vertragspruefung/)
  writeHtmlFile(
    ['vertragspruefung', 'index.html'],
    generateContractReviewHtml('DE'),
    'German vertragspruefung/index.html'
  );

  // 4. Generate English en/contract-review/index.html (https://vardalegal.com/en/contract-review/)
  writeHtmlFile(
    ['en', 'contract-review', 'index.html'],
    generateContractReviewHtml('EN'),
    'English en/contract-review/index.html'
  );
}

build();
