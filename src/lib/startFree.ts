/* Start for free: every sign-up call to action opens the app's sign-up page
   at ai.checkgrow.com/signup (30-day free trial). The campaign that brought the
   visitor travels with them, so attribution is not lost between the two
   sites:

     utm_source, utm_medium, utm_campaign, utm_term, utm_content, utm_id
     gclid, gbraid, wbraid, fbclid, li_fat_id, msclkid, ttclid

   The values come from the attribution the <head> script resolved
   (lib/attribution.ts: this landing, or the consented first-party cookies
   of an earlier visit), else from the current URL. Only a real campaign
   touch is forwarded: one whose landing URL carried utm_* or an ad click
   id. A touch the site inferred from a referrer (google / organic,
   linkedin / social) is not a campaign, and turning it into utm_* would
   make the app report every organic visit as a campaign.

   Nothing is stored: the parameters go in the link only, so this needs no
   consent of its own. The app keeps them for the new account (signup_utm,
   captured on its auth page); it does not read the cg_attr_* cookies. */

import { CLICK_ID_KEYS, UTM_KEYS, type Touch } from "./attribution.ts";

/* the app's sign-up page itself: the app captures utm_* and click ids from
   the URL of its auth page only, and a signed-out visit to "/" redirects to
   /auth without the query string, so linking to "/" would lose the campaign */
export const APP_SIGNUP_URL = "https://ai.checkgrow.com/signup";

const FORWARDED = [...UTM_KEYS, ...CLICK_ID_KEYS] as const;

/* a touch built from campaign parameters, not inferred from a referrer */
export function isCampaignTouch(touch: Touch | null | undefined): touch is Touch {
  if (!touch) return false;
  if (CLICK_ID_KEYS.some((k) => touch[k])) return true;
  const landing = touch.landing_page ?? "";
  return /[?&]utm_[a-z]+=/i.test(landing);
}

/* the sign-up URL with the campaign parameters of `touch` and `search`
   (the current query string): the current URL wins, then the touch */
export function startFreeUrl(touch: Touch | null | undefined, search = ""): string {
  const url = new URL(APP_SIGNUP_URL);
  const current = new URLSearchParams(search);
  const fromTouch = isCampaignTouch(touch) ? touch : null;
  for (const key of FORWARDED) {
    const value = current.get(key) || current.get(key.toUpperCase()) || fromTouch?.[key];
    if (value) url.searchParams.set(key, value.trim().slice(0, 300));
  }
  return url.toString();
}
