import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { ANNUAL_DISCOUNT, buildPlans, formatPrice, planPrice } from '../src/lib/pricing.ts';
import { pricingQuestions } from '../src/lib/faq.ts';
import { pricing } from '../src/i18n/dictionaries/en/pricing.ts';
import { faq } from '../src/i18n/dictionaries/en/faq.ts';
/* the English site, built the way the pages build it */
const plans = buildPlans(pricing);
const pricingDescription = pricing.meta.description;
const pricingFaqItems = pricingQuestions(faq);

test('the dedicated page preserves the approved homepage plans', () => {
  assert.deepEqual(plans.map(({ id, monthly }) => [id, monthly]), [
    ['business', 499], ['agency', 997], ['growth', 4997], ['enterprise', null],
  ]);
  assert.equal(ANNUAL_DISCOUNT, 0.1);
  assert.equal(new Set(plans.map(plan => plan.id)).size, plans.length);
});

test('both billing modes use the same prices and exact formatted annual totals', () => {
  assert.deepEqual(plans.map(plan => planPrice(plan, 'monthly')), [499, 997, 4997, null]);
  const annual = plans.map(plan => planPrice(plan, 'annual'));
  assert.deepEqual(annual.map(price => price === null ? 'Custom' : formatPrice(price)), ['449.10', '897.30', '4,497.30', 'Custom']);
  assert.deepEqual(annual.filter(price => price !== null).map(price => formatPrice(price * 12)), ['5,389.20', '10,767.60', '53,967.60']);
});

test('pricing answers and metadata contain the shared plan facts', () => {
  const text = pricingFaqItems.map(item => item.a).join(' ');
  assert.equal(new Set(pricingFaqItems.map(item => item.q)).size, pricingFaqItems.length);
  for (const plan of plans) {
    assert.ok(text.includes(plan.name));
    assert.ok(text.includes(plan.specs[1].value.toLowerCase()));
    assert.ok(pricingDescription.includes(plan.monthly === null ? 'custom pricing' : formatPrice(plan.monthly)));
    assert.deepEqual(plan.specs.map(spec => spec.label), ['Brands', 'Growth Credits', 'Team seats', 'Managed accounts']);
    assert.ok(pricingFaqItems.every(item => item.q && item.a && !item.a.includes('undefined')));
  }
});

test('self-serve plans start the free trial in the app; Enterprise talks to sales', () => {
  for (const plan of plans) {
    if (plan.id === 'enterprise') {
      assert.equal(plan.cta.kind, 'contact-sales');
      assert.equal(plan.cta.href, '/book-a-demo');
    } else {
      assert.equal(plan.cta.kind, 'start-free');
      assert.equal(plan.cta.href, 'https://ai.checkgrow.com/signup');
    }
  }
  const component = readFileSync(new URL('../src/components/sections/Pricing.tsx', import.meta.url), 'utf8');
  /* the trial link carries the campaign (StartFreeLink); sales stays an internal link */
  assert.match(component, /plan\.cta\.kind === "start-free"/);
  assert.match(component, /<StartFreeLink location=\{`pricing-\$\{plan\.id\}`\}/);
  assert.match(component, /<Link href=\{plan\.cta\.href\}/);
  assert.doesNotMatch(component, /<Link href=\{plan\.cta\.href\}[^>]*target=/);
});

test('the mobile rail ends on the final call to action; machine-readable contact offers both routes', () => {
  const rail = readFileSync(new URL('../src/components/MobileScrollRail.tsx', import.meta.url), 'utf8');
  assert.match(rail, /\{ id: "waitlist" \}/);
  const home = readFileSync(new URL('../src/i18n/dictionaries/en/home.ts', import.meta.url), 'utf8');
  assert.match(home, /waitlist: "Start for free"/);
  const markdown = readFileSync(new URL('../src/lib/markdown.ts', import.meta.url), 'utf8');
  assert.match(markdown, /fmt\(m\.contact\.startFree, \{ url: APP_SIGNUP_URL \}\)/);
  assert.match(markdown, /fmt\(m\.contact\.contactSales, \{ url: contactSalesUrl \}\)/);
  assert.doesNotMatch(markdown, /SALES_CALENDAR|calendar\.app\.google/);
  const security = readFileSync(new URL('../src/components/news/SecurityArticle.tsx', import.meta.url), 'utf8');
  assert.match(security, /<Link href="\/book-a-demo">\{t\.contact\.link\}/);
  const newsCopy = readFileSync(new URL('../src/i18n/dictionaries/en/news.ts', import.meta.url), 'utf8');
  assert.match(newsCopy, /link: "Discuss your security requirements"/);
});

test('the standalone route reuses pricing and the shared FAQ rather than copying plans', () => {
  const page = readFileSync(new URL('../src/app/[lang]/pricing/page.tsx', import.meta.url), 'utf8');
  const home = readFileSync(new URL('../src/app/[lang]/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /<Pricing standalone\s*\/>/);
  assert.match(home, /<Pricing\s*\/>/);
  assert.match(page, /items=\{pricingFaqItems\}/);
  assert.match(page, /path: "\/pricing"/);
  assert.doesNotMatch(page, /499|997|4997/);
});

test('the branded currency menu precedes billing in the shared pricing component', () => {
  const component = readFileSync(new URL('../src/components/sections/Pricing.tsx', import.meta.url), 'utf8');
  const currency = component.indexOf('<CurrencySelect ');
  assert.ok(currency > 0 && currency < component.indexOf('aria-label={t.section.billingLabel}'));
  assert.doesNotMatch(component, /<select/);
  const menu = readFileSync(new URL('../src/components/pricing/CurrencySelect.tsx', import.meta.url), 'utf8');
  assert.match(menu, /role="combobox"/);
  assert.match(menu, /role="listbox"/);
  assert.match(menu, /aria-activedescendant=/);
  assert.match(menu, /aria-disabled=/);
  assert.match(menu, /rounded-card bg-raised/);
});

test('pricing keeps the table prominent and puts currency disclosures below the plans', () => {
  const component = readFileSync(new URL('../src/components/sections/Pricing.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(component, /href="#customer-results"|href="#pricing-questions"/);
  const plansEnd = component.indexOf('{t.topUp}');
  assert.ok(plansEnd > 0 && component.indexOf('id="pricing-currency-note"') > plansEnd);
  assert.match(component, /id="pricing-currency-note"[^>]*role="status"/);
});
