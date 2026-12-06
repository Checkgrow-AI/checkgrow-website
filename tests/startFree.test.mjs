import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_SIGNUP_URL, isCampaignTouch, startFreeUrl } from '../src/lib/startFree.ts';

const campaign = {
  utm_source: 'linkedin', utm_medium: 'paid_social', utm_campaign: 'q4_demo', utm_content: 'video_a', gclid: 'G-1',
  landing_page: 'https://checkgrow.com/pricing?utm_source=linkedin&utm_medium=paid_social&utm_campaign=q4_demo&gclid=G-1',
  referrer: 'https://www.linkedin.com/', ts: 1,
};

test('no campaign: the bare sign-up URL', () => {
  assert.equal(startFreeUrl(null, ''), APP_SIGNUP_URL);
});

test('a stored campaign touch travels as utm_* and click ids, nothing else', () => {
  const url = new URL(startFreeUrl(campaign, ''));
  assert.equal(url.origin + url.pathname, APP_SIGNUP_URL);
  assert.equal(url.searchParams.get('utm_source'), 'linkedin');
  assert.equal(url.searchParams.get('utm_campaign'), 'q4_demo');
  assert.equal(url.searchParams.get('gclid'), 'G-1');
  assert.equal(url.searchParams.get('landing_page'), null);
  assert.equal(url.searchParams.get('referrer'), null);
});

test('the current URL wins over the stored touch', () => {
  const url = new URL(startFreeUrl(campaign, '?utm_campaign=black_friday&fbclid=F-9'));
  assert.equal(url.searchParams.get('utm_campaign'), 'black_friday');
  assert.equal(url.searchParams.get('fbclid'), 'F-9');
  assert.equal(url.searchParams.get('utm_source'), 'linkedin');
});

test('a touch inferred from a referrer is not a campaign', () => {
  const organic = { utm_source: 'google', utm_medium: 'organic', landing_page: 'https://checkgrow.com/', referrer: 'https://www.google.com/' };
  assert.equal(isCampaignTouch(organic), false);
  assert.equal(startFreeUrl(organic, ''), APP_SIGNUP_URL);
});

test('an ad click id alone makes a campaign touch', () => {
  assert.equal(isCampaignTouch({ utm_source: 'google', utm_medium: 'cpc', gclid: 'X', landing_page: 'https://checkgrow.com/?gclid=X' }), true);
});
