import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  staticContentData,
  siteMetadata,
  renderStaticHtmlForLanguage,
  buildJsonLdSchema,
  contractReviewMetadata,
  buildContractReviewJsonLdSchema,
  renderContractReviewStaticHtmlForLanguage,
  VARDA_CONTACT_CHANNELS
} from '../src/staticContent.ts';
import { contractReviewContent } from '../src/contractReviewContent.ts';

const __filename = fileURLToPath(import.meta.url);
const rootDir = path.resolve(path.dirname(__filename), '..');

async function runRegressionTest() {
  console.log('====================================================');
  console.log('VARDA LEGAL: Content Synchronization Regression Test');
  console.log('====================================================\n');

  let failed = false;

  // 1. Verify App.tsx and ContractReviewPage.tsx consume single sources of truth
  const appTsxPath = path.resolve(rootDir, 'src/App.tsx');
  const appTsxContent = fs.readFileSync(appTsxPath, 'utf-8');
  const contractReviewTsxPath = path.resolve(rootDir, 'src/components/ContractReviewPage.tsx');
  const contractReviewTsxContent = fs.readFileSync(contractReviewTsxPath, 'utf-8');

  console.log('1. Checking App.tsx & ContractReviewPage.tsx imports and consumption...');
  const requiredAppImports = [
    'staticContentData',
    'siteMetadata',
    'buildJsonLdSchema',
    'contractReviewMetadata',
    'buildContractReviewJsonLdSchema'
  ];
  const hasAllAppImports =
    appTsxContent.includes('from "./staticContent"') &&
    requiredAppImports.every((sym) => appTsxContent.includes(sym));

  if (!hasAllAppImports) {
    console.error('❌ FAIL: App.tsx is missing expected imports from ./staticContent');
    failed = true;
  } else {
    console.log('✓ PASS: App.tsx imports staticContentData, siteMetadata, contractReviewMetadata, and schema builders from ./staticContent');
  }

  if (!appTsxContent.includes('{staticContentData[lang].transactionDesc}')) {
    console.error('❌ FAIL: App.tsx does not consume staticContentData[lang].transactionDesc directly');
    failed = true;
  } else {
    console.log('✓ PASS: App.tsx consumes staticContentData[lang].transactionDesc directly');
  }

  if (!appTsxContent.includes('{staticContentData[lang].feeNoteStatement}')) {
    console.error('❌ FAIL: App.tsx does not consume staticContentData[lang].feeNoteStatement directly');
    failed = true;
  } else {
    console.log('✓ PASS: App.tsx consumes staticContentData[lang].feeNoteStatement directly');
  }

  if (!contractReviewTsxContent.includes('import { contractReviewContent } from "../contractReviewContent"')) {
    console.error('❌ FAIL: ContractReviewPage.tsx does not import contractReviewContent from ../contractReviewContent');
    failed = true;
  } else {
    console.log('✓ PASS: ContractReviewPage.tsx imports contractReviewContent from ../contractReviewContent');
  }

  // 1b. Verify React desktop nav, mobile drawer, 2x2 Mandatswelten, and footer consume staticContentData & route to Contract Review
  const reactNavChecks: { label: string; ok: boolean }[] = [
    { label: 'staticContentData[lang].navLinks consumption', ok: appTsxContent.includes('staticContentData[lang].navLinks.map') },
    { label: 'staticContentData[lang].mandatesList consumption', ok: appTsxContent.includes('staticContentData[lang].mandatesList.map') },
    { label: 'navigateToContractReview handler', ok: appTsxContent.includes('const navigateToContractReview') },
    { label: 'mobile drawer Contract Review entry', ok: appTsxContent.includes('isContractReview: true') && appTsxContent.includes('label: lang === "DE" ? "Vertragsprüfung" : "Contract Review"') },
    { label: '2x2 Mandatswelten grid & link rendering', ok: appTsxContent.includes('grid-cols-1 md:grid-cols-2') && appTsxContent.includes('mandate.linkHref && mandate.linkLabel') }
  ];

  for (const check of reactNavChecks) {
    if (!check.ok) {
      console.error(`❌ FAIL [App.tsx]: Missing ${check.label}`);
      failed = true;
    }
  }
  if (reactNavChecks.every((chk) => chk.ok)) {
    console.log('✓ PASS: App.tsx desktop nav, mobile drawer, 2x2 Mandatswelten, and footer link cleanly to Contract Review');
  }

  // 1c. Verify navLinks order and 4th Mandatswelt in staticContentData
  for (const l of ['DE', 'EN'] as const) {
    const d = staticContentData[l];
    const expectedLabel = l === 'DE' ? 'Vertragsprüfung' : 'Contract Review';
    const expectedHref = l === 'DE' ? '/vertragspruefung/' : '/en/contract-review/';
    const startupsIdx = d.navLinks.findIndex((n) => n.label === 'Startups & Scale-ups');
    const crNav = d.navLinks[startupsIdx + 1];
    const maMandate = d.mandatesList[2];
    const crMandate = d.mandatesList[3];

    const navOrderOk =
      startupsIdx >= 0 &&
      crNav?.label === expectedLabel &&
      crNav?.href === expectedHref;
    const mandatesOk =
      d.mandatesList.length === 4 &&
      Boolean(maMandate?.badge) &&
      crMandate?.title === expectedLabel &&
      crMandate?.linkHref === expectedHref &&
      Boolean(crMandate?.linkLabel);

    if (!navOrderOk || !mandatesOk) {
      console.error(`❌ FAIL [${l} staticContentData]: navLinks order or 4th Mandatswelt check failed`);
      failed = true;
    } else {
      console.log(`✓ PASS: ${l} navLinks places ${expectedLabel} right after Startups & Scale-ups and includes 4th Mandatswelt`);
    }
  }

  // 2. Verify static generator consumes staticContentData & contractReviewContent
  console.log('\n2. Checking static HTML generation from staticContentData & contractReviewContent...');
  const deStaticHtml = renderStaticHtmlForLanguage('DE');
  const enStaticHtml = renderStaticHtmlForLanguage('EN');
  const deCrStaticHtml = renderContractReviewStaticHtmlForLanguage('DE');
  const enCrStaticHtml = renderContractReviewStaticHtmlForLanguage('EN');

  if (!deStaticHtml.includes(staticContentData.DE.transactionDesc)) {
    console.error('❌ FAIL: German static HTML does not contain staticContentData.DE.transactionDesc');
    failed = true;
  } else {
    console.log('✓ PASS: German static HTML contains exact staticContentData.DE.transactionDesc');
  }

  if (!enStaticHtml.includes(staticContentData.EN.transactionDesc)) {
    console.error('❌ FAIL: English static HTML does not contain staticContentData.EN.transactionDesc');
    failed = true;
  } else {
    console.log('✓ PASS: English static HTML contains exact staticContentData.EN.transactionDesc');
  }

  if (!deStaticHtml.includes(staticContentData.DE.feeNoteStatement)) {
    console.error('❌ FAIL: German static HTML does not contain staticContentData.DE.feeNoteStatement');
    failed = true;
  } else {
    console.log('✓ PASS: German static HTML contains exact staticContentData.DE.feeNoteStatement');
  }

  if (!enStaticHtml.includes(staticContentData.EN.feeNoteStatement)) {
    console.error('❌ FAIL: English static HTML does not contain staticContentData.EN.feeNoteStatement');
    failed = true;
  } else {
    console.log('✓ PASS: English static HTML contains exact staticContentData.EN.feeNoteStatement');
  }

  // Verify obsolete standalone pricing section is completely removed on homepage
  if (deStaticHtml.includes('05 / HONORARMODELL') || deStaticHtml.includes('Klarer Scope. Fester Preis.') || deStaticHtml.includes('id="honorar"')) {
    console.error('❌ FAIL: German static HTML still contains obsolete standalone pricing section or anchor');
    failed = true;
  } else {
    console.log('✓ PASS: German static HTML does not contain obsolete standalone pricing section or anchor');
  }

  if (enStaticHtml.includes('05 / FEE MODEL') || enStaticHtml.includes('id="honorar"') || enStaticHtml.includes('id="fees"')) {
    console.error('❌ FAIL: English static HTML still contains obsolete standalone pricing section or anchor');
    failed = true;
  } else {
    console.log('✓ PASS: English static HTML does not contain obsolete standalone pricing section or anchor');
  }

  // Verify Contract Review DE & EN static HTML completeness (all 9 sections, fees, all 11 FAQs, email, footer) and confirm removed example is absent
  const checkContractReviewHtml = (html: string, lang: 'DE' | 'EN') => {
    const c = contractReviewContent[lang];
    const d = staticContentData[lang];
    const checks: { label: string; ok: boolean }[] = [
      { label: 'Hero heading', ok: html.includes(c.hero.headingLines[0]) && html.includes(c.hero.headingLines[1]) },
      { label: 'Hero fee', ok: html.includes(c.hero.feeValue) },
      { label: 'Contact email', ok: html.includes(c.hero.email) },
      { label: 'Section 02 Approach', ok: html.includes(c.approach.closingStatement) },
      { label: 'Section 03 Scope', ok: c.scope.items.every((i) => html.includes(i.title) && html.includes(i.body)) },
      { label: 'Removed illustrative example absent', ok: !html.includes('id="beispiel"') && !html.includes('Was anwaltliche Prüfung konkret verändert') && !html.includes('What a legal review changes in practice') && !html.includes('<del>') && !html.includes('<ins>') },
      { label: 'Section 04 Contract types', ok: c.contractTypes.categories.every((cat) => html.includes(cat)) },
      { label: 'Section 05 Fees tiers', ok: c.fees.tiers.every((t) => html.includes(t.fee) && html.includes(t.description)) },
      { label: 'Section 06 Process steps', ok: c.process.steps.every((s) => html.includes(s.title) && html.includes(s.body)) },
      { label: 'Section 07 Partner bio', ok: c.partner.body.every((p) => html.includes(p)) },
      { label: `Section 08 All ${c.faq.items.length} FAQs`, ok: c.faq.items.every((f) => html.includes(f.question) && html.includes(f.answer)) },
      { label: 'Section 09 Contact note', ok: html.includes(c.contact.closingNote) },
      { label: 'Header/Footer Navigation & Language links', ok: d.navLinks.every((n) => html.includes(n.label) && html.includes(`href="${n.href}"`)) && html.includes('href="/vertragspruefung/"') && html.includes('href="/en/contract-review/"') && html.includes(d.footerBarNote) }
    ];

    for (const check of checks) {
      if (!check.ok) {
        console.error(`❌ FAIL [${lang} Contract Review]: Failed ${check.label}`);
        failed = true;
      }
    }
    if (checks.every((chk) => chk.ok)) {
      console.log(`✓ PASS: ${lang} Contract Review static HTML contains all 9 sections, fees, ${c.faq.items.length} FAQs, nav, language links, email & footer (illustrative example removed)`);
    }
  };

  checkContractReviewHtml(deCrStaticHtml, 'DE');
  checkContractReviewHtml(enCrStaticHtml, 'EN');

  // Verify homepage static HTML includes 4th Mandatswelt, inbound Contract Review link, and header/footer language links
  for (const [html, l] of [[deStaticHtml, 'DE'], [enStaticHtml, 'EN']] as const) {
    const d = staticContentData[l];
    const crMandate = d.mandatesList[3];
    const expectedHref = l === 'DE' ? '/vertragspruefung/' : '/en/contract-review/';
    const ok =
      html.includes(crMandate.title) &&
      html.includes(crMandate.body) &&
      html.includes(`href="${expectedHref}"`) &&
      html.includes('href="/"') &&
      html.includes('href="/en/"') &&
      d.navLinks.every((n) => html.includes(n.label));

    if (!ok) {
      console.error(`❌ FAIL [${l} Homepage static HTML]: Missing 4th Mandatswelt, Contract Review link, or language links`);
      failed = true;
    } else {
      console.log(`✓ PASS: ${l} Homepage static HTML includes 4th Mandatswelt, inbound Contract Review links, and header/footer language links`);
    }
  }

  // 3. Regression Simulation: prove single source of truth for both homepage and Contract Review
  console.log('\n3. Simulating mutations to prove dual synchronization...');
  const originalDeDesc = staticContentData.DE.transactionDesc;
  const originalCrDeSubheading = contractReviewContent.DE.hero.subheading;
  const testMutation = 'REGRESSION_TEST_TRANSACTION_DESC_V99';
  const testCrMutation = 'REGRESSION_TEST_CR_SUBHEADING_V99';

  try {
    staticContentData.DE.transactionDesc = testMutation;
    const mutatedStaticHtml = renderStaticHtmlForLanguage('DE');

    if (!mutatedStaticHtml.includes(testMutation) || staticContentData.DE.transactionDesc !== testMutation) {
      console.error('❌ FAIL: Mutated static/runtime homepage content did not reflect changed transactionDesc');
      failed = true;
    } else {
      console.log('✓ PASS: Mutated homepage static & runtime output directly reflect updated transactionDesc');
    }

    contractReviewContent.DE.hero.subheading = testCrMutation;
    const mutatedCrStaticHtml = renderContractReviewStaticHtmlForLanguage('DE');
    if (!mutatedCrStaticHtml.includes(testCrMutation) || contractReviewContent.DE.hero.subheading !== testCrMutation) {
      console.error('❌ FAIL: Mutated Contract Review static/runtime content did not reflect changed subheading');
      failed = true;
    } else {
      console.log('✓ PASS: Mutated Contract Review static & runtime output directly reflect updated hero.subheading');
    }
  } finally {
    staticContentData.DE.transactionDesc = originalDeDesc;
    contractReviewContent.DE.hero.subheading = originalCrDeSubheading;
  }

  // 4. Verify generated HTML entry points and dist/ outputs on disk
  console.log('\n4. Verifying pre-rendered HTML entry points and dist/ outputs on disk...');
  const verifyHtmlFile = (relPath: string, expectedTexts: string[], required: boolean) => {
    const fullPath = path.resolve(rootDir, relPath);
    if (!fs.existsSync(fullPath)) {
      if (required) {
        console.error(`❌ FAIL: Missing required HTML file ${relPath}`);
        failed = true;
      } else {
        console.warn(`⚠️ WARNING: ${relPath} does not exist yet (run npm run build)`);
      }
      return;
    }
    const content = fs.readFileSync(fullPath, 'utf-8');
    // React escapes ampersands in pre-rendered text.
    const decoded = content.replaceAll('&amp;', '&');
    const missing = expectedTexts.filter((txt) => !content.includes(txt) && !decoded.includes(txt));
    if (missing.length > 0) {
      console.error(`❌ FAIL: ${relPath} is missing expected strings: ${missing.join(' | ')}`);
      failed = true;
    } else {
      console.log(`✓ PASS: ${relPath} verified on disk (${content.length} chars)`);
    }
  };

  const buildHomeChecks = (lang: 'DE' | 'EN') => {
    const d = staticContentData[lang];
    const meta = siteMetadata[lang];
    const crMandate = d.mandatesList[3];
    const expectedHref = lang === 'DE' ? '/vertragspruefung/' : '/en/contract-review/';
    return [
      `<meta property="og:image" content="${meta.ogImageUrl}" />`,
      `<meta property="og:image:width" content="${meta.ogImageWidth}" />`,
      `<meta property="og:image:height" content="${meta.ogImageHeight}" />`,
      `<meta property="og:image:alt" content="${meta.ogImageAlt}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:image" content="${meta.ogImageUrl}" />`,
      `<meta name="twitter:image:alt" content="${meta.ogImageAlt}" />`,
      d.transactionDesc,
      crMandate.title,
      crMandate.body,
      `href="${expectedHref}"`,
      'href="/"',
      'href="/en/"',
      VARDA_CONTACT_CHANNELS.phoneDisplay,
      `href="${VARDA_CONTACT_CHANNELS.phoneHref}"`,
      VARDA_CONTACT_CHANNELS.whatsappDisplay,
      `href="${VARDA_CONTACT_CHANNELS.whatsappHref}"`,
      d.contactConfidentialityNote,
      ...d.navLinks.map((n) => n.label)
    ];
  };

  const deHomeExpected = buildHomeChecks('DE');
  const enHomeExpected = buildHomeChecks('EN');

  verifyHtmlFile('index.html', deHomeExpected, false);
  verifyHtmlFile('en/index.html', enHomeExpected, false);
  verifyHtmlFile('dist/index.html', deHomeExpected, false);
  verifyHtmlFile('dist/en/index.html', enHomeExpected, false);

  const deMeta = contractReviewMetadata.DE;
  const enMeta = contractReviewMetadata.EN;

  const buildCrMetaChecks = (lang: 'DE' | 'EN') => {
    const meta = contractReviewMetadata[lang];
    const c = contractReviewContent[lang];
    return [
      `<title>${meta.title}</title>`,
      `<meta name="title" content="${meta.title}" />`,
      `<meta name="description" content="${meta.description}" />`,
      `<link rel="canonical" href="${meta.canonicalUrl}" />`,
      `<link rel="alternate" hreflang="de" href="${meta.hreflangDe}" />`,
      `<link rel="alternate" hreflang="en" href="${meta.hreflangEn}" />`,
      `<link rel="alternate" hreflang="x-default" href="${meta.hreflangXDefault}" />`,
      `<meta property="og:site_name" content="Varda Legal" />`,
      `<meta property="og:title" content="${meta.title}" />`,
      `<meta property="og:description" content="${meta.description}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:url" content="${meta.canonicalUrl}" />`,
      `<meta property="og:image" content="${meta.ogImageUrl}" />`,
      `<meta property="og:image:width" content="${meta.ogImageWidth}" />`,
      `<meta property="og:image:height" content="${meta.ogImageHeight}" />`,
      `<meta property="og:image:alt" content="${meta.ogImageAlt}" />`,
      `<meta property="og:locale" content="${meta.ogLocale}" />`,
      `<meta property="og:locale:alternate" content="${meta.ogLocaleAlternate}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${meta.title}" />`,
      `<meta name="twitter:description" content="${meta.description}" />`,
      `<meta name="twitter:image" content="${meta.ogImageUrl}" />`,
      `<meta name="twitter:image:alt" content="${meta.ogImageAlt}" />`,
      c.hero.headingLines[0],
      c.fees.tiers[0].fee,
      c.faq.items[10].answer,
      'href="/vertragspruefung/"',
      'href="/en/contract-review/"',
      'info@vardalegal.com',
      VARDA_CONTACT_CHANNELS.phoneDisplay,
      `href="${VARDA_CONTACT_CHANNELS.phoneHref}"`,
      VARDA_CONTACT_CHANNELS.whatsappDisplay,
      `href="${VARDA_CONTACT_CHANNELS.whatsappHref}"`
    ];
  };

  const deCrExpected = buildCrMetaChecks('DE');
  const enCrExpected = buildCrMetaChecks('EN');

  verifyHtmlFile('vertragspruefung/index.html', deCrExpected, false);
  verifyHtmlFile('en/contract-review/index.html', enCrExpected, false);
  verifyHtmlFile('dist/vertragspruefung/index.html', deCrExpected, false);
  verifyHtmlFile('dist/en/contract-review/index.html', enCrExpected, false);

  const socialAssets = [
    'og-home-de.jpg',
    'og-home-en.jpg',
    'og-contract-review-de.jpg',
    'og-contract-review-en.jpg'
  ];
  for (const filename of socialAssets) {
    for (const dir of ['public/social', 'dist/social']) {
      const assetPath = path.resolve(rootDir, dir, filename);
      if (!fs.existsSync(assetPath)) {
        console.error(`❌ FAIL: Missing social sharing image ${dir}/${filename}`);
        failed = true;
      }
    }
  }
  if (!failed) {
    console.log('✓ PASS: All 4 social sharing JPEG files verified in public/social/ and dist/social/');
  }

  // 5. Verify Contract Review Schema.org structured data & public/sitemap.xml
  console.log('\n5. Verifying Schema.org entities and public/sitemap.xml...');
  for (const l of ['DE', 'EN'] as const) {
    const schema = buildContractReviewJsonLdSchema(l) as { '@graph': any[] };
    const graph = schema['@graph'];
    const types = new Set(graph.map((n) => n['@type']));
    const hasRequiredTypes = ['WebSite', 'LegalService', 'Person', 'Service', 'WebPage', 'FAQPage'].every((t) =>
      types.has(t)
    );
    const legalServiceNode = graph.find((n) => n['@id'] === 'https://vardalegal.com/#legalservice');
    const personNode = graph.find((n) => n['@id'] === 'https://vardalegal.com/#konstantin-filbinger');
    const serviceNode = graph.find((n) => n['@type'] === 'Service');
    const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
    const offersOk =
      serviceNode?.offers?.[0]?.priceSpecification?.price === 500 &&
      serviceNode?.offers?.[0]?.priceSpecification?.valueAddedTaxIncluded === false &&
      serviceNode?.offers?.[1]?.priceSpecification?.minPrice === 950 &&
      serviceNode?.offers?.[1]?.priceSpecification?.valueAddedTaxIncluded === false;
    const faqMatchOk =
      Array.isArray(faqNode?.mainEntity) &&
      faqNode.mainEntity.length === contractReviewContent[l].faq.items.length &&
      contractReviewContent[l].faq.items.every(
        (item, idx) =>
          faqNode.mainEntity[idx].name === item.question &&
          faqNode.mainEntity[idx].acceptedAnswer?.text === item.answer
      );

    const homeSchema = buildJsonLdSchema(l) as { '@graph': any[] };
    const homeLegalService = homeSchema['@graph'].find((n) => n['@id'] === 'https://vardalegal.com/#legalservice');
    const phoneOk =
      homeLegalService?.telephone === VARDA_CONTACT_CHANNELS.phoneDisplay &&
      legalServiceNode?.telephone === VARDA_CONTACT_CHANNELS.phoneDisplay &&
      !JSON.stringify(homeSchema).includes('+49 89 21530930') &&
      !JSON.stringify(schema).includes('+49 89 21530930');

    if (!hasRequiredTypes || !legalServiceNode || !personNode || !offersOk || !faqMatchOk || !phoneOk) {
      console.error(`❌ FAIL [${l} JSON-LD]: Schema validation failed (phoneOk=${phoneOk})`);
      failed = true;
    } else {
      console.log(`✓ PASS: ${l} JSON-LD verified (6 CR entities, stable @ids, pricing specs, ${faqNode.mainEntity.length} verbatim FAQs, direct telephone ${VARDA_CONTACT_CHANNELS.phoneDisplay})`);
    }
  }

  const sitemapPath = path.resolve(rootDir, 'public/sitemap.xml');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
  const sitemapUrls = [
    '<loc>https://vardalegal.com/</loc>',
    '<loc>https://vardalegal.com/en/</loc>',
    '<loc>https://vardalegal.com/vertragspruefung/</loc>',
    '<loc>https://vardalegal.com/en/contract-review/</loc>'
  ];
  if (!sitemapUrls.every((u) => sitemapXml.includes(u))) {
    console.error('❌ FAIL: public/sitemap.xml is missing one or more canonical URLs');
    failed = true;
  } else {
    console.log('✓ PASS: public/sitemap.xml contains all 4 canonical trailing-slash URLs');
  }

  const robotsPath = path.resolve(rootDir, 'public/robots.txt');
  const robotsTxt = fs.readFileSync(robotsPath, 'utf-8');
  if (
    robotsTxt.includes('llms-full.txt') ||
    !robotsTxt.includes('Allow: /vertragspruefung/') ||
    !robotsTxt.includes('Allow: /en/contract-review/') ||
    !robotsTxt.includes('Sitemap: https://vardalegal.com/sitemap.xml')
  ) {
    console.error('❌ FAIL: public/robots.txt failed verification (obsolete llms-full.txt or missing required directives)');
    failed = true;
  } else {
    console.log('✓ PASS: public/robots.txt is clean (no llms-full.txt, canonical routes and sitemap allowed)');
  }

  console.log('\n====================================================');
  if (failed) {
    console.error('TEST RESULT: FAILED - Content sources are divergent');
    process.exit(1);
  } else {
    console.log('TEST RESULT: PASSED - Single source of truth verified across static HTML and React UI');
    console.log('====================================================');
  }
}

runRegressionTest();
