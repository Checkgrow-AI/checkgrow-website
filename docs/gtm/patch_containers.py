#!/usr/bin/env python3
"""Patches the live GTM exports into importable versions:

  GTM-WZ5LH56L (checkgrow.com) v12 -> v13: GA4 start_free_click
  GTM-5BZDM63S (ai.checkgrow.com) v3 -> v4: real sign_up / onboarding_complete / demo_booked
                                             events, production-host only, ad-platform sign-up
                                             conversions prepared (paused)
"""

import copy
import json
import sys
from pathlib import Path

SITE_IN, APP_IN, OUT_DIR = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
TODAY = "2026-12-06"


def tpl(key, value):
    return {"type": "TEMPLATE", "key": key, "value": str(value)}


def boolean(key, value):
    return {"type": "BOOLEAN", "key": key, "value": "true" if value else "false"}


def table(key, rows, k="parameter", v="parameterValue"):
    return {"type": "LIST", "key": key, "list": [{"type": "MAP", "map": [tpl(k, a), tpl(v, b)]} for a, b in rows]}


def equals(a, b):
    return {"type": "EQUALS", "parameter": [tpl("arg0", a), tpl("arg1", b)]}


class Container:
    def __init__(self, path):
        self.doc = json.load(open(path))
        self.cv = self.doc["containerVersion"]
        self.base = {"accountId": self.cv["accountId"], "containerId": self.cv["containerId"]}
        self.next = {k: max([int(x[f"{k}Id"]) for x in self.cv.get(k, [])] + [0]) + 1 for k in ("tag", "trigger", "variable", "folder")}

    def nid(self, kind):
        n = self.next[kind]
        self.next[kind] += 1
        return str(n)

    def find(self, kind, name):
        return next((x for x in self.cv.get(kind, []) if x["name"] == name), None)

    def folder(self, name):
        f = self.find("folder", name)
        if f:
            return f["folderId"]
        f = {**self.base, "folderId": self.nid("folder"), "name": name}
        self.cv.setdefault("folder", []).append(f)
        return f["folderId"]

    def dlv(self, name, key, folder=None):
        v = self.find("variable", name)
        if v:
            return v
        v = {**self.base, "variableId": self.nid("variable"), "name": name, "type": "v",
             "parameter": [{"type": "INTEGER", "key": "dataLayerVersion", "value": "2"}, boolean("setDefaultValue", False), tpl("name", key)],
             "notes": f"{TODAY}: dataLayer value sent by the site."}
        if folder:
            v["parentFolderId"] = folder
        self.cv["variable"].append(v)
        return v

    def const(self, name, value, folder=None):
        v = self.find("variable", name)
        if v:
            return v
        v = {**self.base, "variableId": self.nid("variable"), "name": name, "type": "c", "parameter": [tpl("value", value)]}
        if folder:
            v["parentFolderId"] = folder
        self.cv["variable"].append(v)
        return v

    def custom_event(self, name, event, filters=(), folder=None, existing=None):
        t = self.find("trigger", existing or name)
        body = {"name": name, "type": "CUSTOM_EVENT", "customEventFilter": [equals("{{_event}}", event)], "notes": f"{TODAY}: dataLayer event {event}."}
        if filters:
            body["filter"] = list(filters)
        if t:
            for k in ("filter", "customEventFilter", "autoEventFilter"):
                t.pop(k, None)
            t.update(body)
        else:
            t = {**self.base, "triggerId": self.nid("trigger"), **body}
            self.cv["trigger"].append(t)
        if folder:
            t["parentFolderId"] = folder
        return t["triggerId"]

    def tag(self, name, ttype, params, fire, folder=None, paused=False, consent=None, notes=""):
        t = {**self.base, "tagId": self.nid("tag"), "name": name, "type": ttype, "parameter": params,
             "firingTriggerId": fire, "tagFiringOption": "ONCE_PER_EVENT", "monitoringMetadata": {"type": "MAP"},
             "notes": f"{TODAY}: {notes}".strip()}
        if folder:
            t["parentFolderId"] = folder
        if paused:
            t["paused"] = True
        t["consentSettings"] = consent or {"consentStatus": "NOT_SET"}
        self.cv["tag"].append(t)
        return t

    def drop(self, kind, name):
        self.cv[kind] = [x for x in self.cv.get(kind, []) if x["name"] != name]

    def save(self, path, name, description):
        self.cv["name"] = name
        self.cv["description"] = description
        for x in self.cv.get("tag", []) + self.cv.get("trigger", []) + self.cv.get("variable", []):
            x.pop("fingerprint", None)
        json.dump(self.doc, open(path, "w"), indent=2, ensure_ascii=False)


AD_CONSENT = {"consentStatus": "NEEDED", "consentType": {"type": "LIST", "list": [{"type": "TEMPLATE", "value": "ad_storage"}]}}

# ---------------------------------------------------------------- checkgrow.com
site = Container(SITE_IN)
ga4_folder = next((t.get("parentFolderId") for t in site.cv["tag"] if t["name"] == "GA4 - generate_lead (demo form, step 1)"), None)
cta = site.dlv("DLV - cta_location", "cta_location")
start_free = site.custom_event("CE - start_free_click", "start_free_click")
site.tag(
    "GA4 - start_free_click (to the app sign-up)", "gaawe",
    [
        boolean("sendEcommerceData", False),
        tpl("eventName", "start_free_click"),
        tpl("measurementIdOverride", "{{C - GA4 Measurement ID}}"),
        table("eventSettingsTable", [
            ("cta_location", "{{DLV - cta_location}}"),
            ("lead_source", "{{DLV - attribution_source}}"),
            ("lead_medium", "{{DLV - attribution_medium}}"),
            ("lead_campaign", "{{DLV - attribution_campaign}}"),
            ("first_source", "{{DLV - attribution_first_source}}"),
            ("first_medium", "{{DLV - attribution_first_medium}}"),
            ("first_campaign", "{{DLV - attribution_first_campaign}}"),
        ]),
    ],
    [start_free], folder=ga4_folder,
    notes="Start for free clicked (src/components/StartFreeLink.tsx); the link opens ai.checkgrow.com/signup with the campaign's utm_* and click ids.",
)
site.save(OUT_DIR / "GTM-WZ5LH56L_v13_start-free.json", "v13 · GA4 start_free_click",
          "Adds GA4 start_free_click (cta_location + campaign) for the Start for free buttons that open ai.checkgrow.com/signup. Everything else as v12.")

# ------------------------------------------------------------- ai.checkgrow.com
app = Container(APP_IN)
GA4 = "{{000. (GA4) Metric ID}}"
f_ga4 = app.folder("GA4")
f_trig = app.folder("001. Acionadores")
f_vars = app.folder("000. Variáveis")
f_ads = app.folder("Ads (sign-up conversions)")
PROD = equals("{{Page Hostname}}", "ai.checkgrow.com")

# production host only: staging (ai-staging.checkgrow.com) loads the same container
init = app.find("trigger", "Init - ai.checkgrow.com")
if not init:
    init = {**app.base, "triggerId": app.nid("trigger"), "name": "Init - ai.checkgrow.com", "type": "INIT",
            "filter": [PROD], "parentFolderId": f_trig, "notes": f"{TODAY}: every page on production only (staging shares the container)."}
    app.cv["trigger"].append(init)
setup = app.find("tag", "000. (GA4) Setup / pageview")
setup["firingTriggerId"] = [init["triggerId"]]
setup["consentSettings"] = {"consentStatus": "NOT_SET"}  # Consent Mode decides (default denied in public/boot/tracking.js)

for name, key in (("DLV - method", "method"), ("DLV - event_id", "event_id"), ("DLV - form_name", "form_name")):
    app.dlv(name, key, f_vars)

t_signup = app.custom_event("CE - sign_up", "sign_up", [PROD], f_trig, existing="Sign Up complete")
t_onb = app.custom_event("CE - onboarding_complete", "onboarding_complete", [PROD], f_trig, existing="Onboarding Complete")
t_demo = app.custom_event("CE - demo_booked", "demo_booked", [PROD], f_trig)

# GA4 events: the old URL-guessing tags are replaced by the app's own events
app.drop("tag", "001. (GA4) Sign Up Complete")
app.drop("tag", "001. (GA4) Onboarding Complete")
app.drop("tag", "099. Cookie - Create cookie")
app.drop("tag", "099. Cookie - Remove cookie")
app.drop("variable", "099. Cookie - onboarding_pending")


def ga4_event(name, event, rows, trigger, note):
    return app.tag(name, "gaawe", [
        boolean("sendEcommerceData", False), tpl("eventName", event), tpl("measurementIdOverride", GA4),
        tpl("eventSettingsVariable", "{{099. (GA4) Event Settings}}"),
        table("eventSettingsTable", rows),
    ], [trigger], folder=f_ga4, notes=note)


ga4_event("001. (GA4) sign_up", "sign_up", [("method", "{{DLV - method}}"), ("event_id", "{{DLV - event_id}}")], t_signup,
          "A new account's first signed-in visit (src/lib/signupFunnel.ts), once per user. Replaces signup_complete (URL change to /onboarding).")
ga4_event("002. (GA4) onboarding_complete", "onboarding_complete", [("event_id", "{{DLV - event_id}}")], t_onb,
          "Onboarding finished (src/pages/Onboarding.tsx), once per user. Replaces the /knowledge-center + cookie guess.")
ga4_event("003. (GA4) demo_booked", "demo_booked", [("form_name", "{{DLV - form_name}}"), ("event_id", "{{DLV - event_id}}")], t_demo,
          "Demo booked inside the app (form_name app_demo); the website's booking sends form_name book_a_demo.")

# Ad-platform sign-up conversions: prepared, PAUSED. Before un-pausing: create the conversion
# actions, replace SET_ME, and allow the vendor hosts in the app's CSP (nginx/csp.conf).
app.const("C - Google Ads Tag ID", "AW-17721618066", f_vars)
app.const("C - Google Ads Conversion ID", "17721618066", f_vars)
app.const("C - Google Ads Label - Sign up", "SET_ME", f_vars)
app.const("C - Meta Pixel ID", "1305621201610364", f_vars)
app.const("C - LinkedIn Partner ID", "11099313", f_vars)
app.const("C - LinkedIn Conversion ID - Sign up", "SET_ME", f_vars)
PAUSED = "PAUSED until the conversion action exists and nginx/csp.conf allows the vendor hosts."

app.tag("Google Ads - Google tag", "googtag", [tpl("tagId", "{{C - Google Ads Tag ID}}")], [init["triggerId"]], f_ads, paused=True, notes=PAUSED)
app.tag("Google Ads - Conversion Linker", "gclidw", [boolean("enableCrossDomain", False), boolean("enableUrlPassthrough", False), boolean("enableCookieOverrides", False)],
        [init["triggerId"]], f_ads, paused=True, notes=PAUSED)
app.tag("Google Ads - Conversion - Sign up", "awct", [
    boolean("enableNewCustomerReporting", False), boolean("enableConversionLinker", True), boolean("enableProductReporting", False),
    tpl("conversionId", "{{C - Google Ads Conversion ID}}"), tpl("conversionLabel", "{{C - Google Ads Label - Sign up}}"),
    tpl("orderId", "{{DLV - event_id}}"), boolean("rdp", False),
], [t_signup], f_ads, paused=True, notes=PAUSED)

site_doc = json.load(open(SITE_IN))["containerVersion"]
meta = copy.deepcopy(next(t for t in site_doc["tag"] if t["name"].startswith("Meta - Lead")))
template = copy.deepcopy(site_doc["customTemplate"][0])
template.update(app.base)
template.pop("fingerprint", None)
if not any(t.get("name") == "Facebook Pixel" for t in app.cv.get("customTemplate", [])):
    app.cv.setdefault("customTemplate", []).append(template)
meta_params = [p for p in meta["parameter"] if p["key"] not in ("standardEventName", "objectPropertyList")]
meta_params += [tpl("standardEventName", "CompleteRegistration"),
                {"type": "LIST", "key": "objectPropertyList", "list": [
                    {"type": "MAP", "map": [tpl("name", "content_name"), tpl("value", "Checkgrow sign up")]},
                    {"type": "MAP", "map": [tpl("name", "status"), tpl("value", "{{DLV - method}}")]}]}]
app.tag("Meta - CompleteRegistration (sign up)", meta["type"], meta_params, [t_signup], f_ads, paused=True, consent=AD_CONSENT, notes=PAUSED)
app.tag("LinkedIn - Insight Tag", "html", [tpl("html", next(p["value"] for t in site_doc["tag"] if t["name"] == "LinkedIn - Insight Tag" for p in t["parameter"] if p["key"] == "html")),
                                            boolean("supportDocumentWrite", False)],
        [init["triggerId"]], f_ads, paused=True, consent=AD_CONSENT, notes=PAUSED)
app.tag("LinkedIn - Conversion - Sign up", "html", [
    tpl("html", "<script>window.lintrk=window.lintrk||function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=window.lintrk.q||[];"
                "window.lintrk('track', { conversion_id: {{C - LinkedIn Conversion ID - Sign up}} });</script>"),
    boolean("supportDocumentWrite", False),
], [t_signup], f_ads, paused=True, consent=AD_CONSENT, notes=PAUSED)

app.save(OUT_DIR / "GTM-5BZDM63S_v4_signup-funnel.json", "v4 · sign-up funnel events",
         "GA4 sign_up, onboarding_complete and demo_booked from the app's own dataLayer events (replaces URL-guessing triggers and the onboarding cookie); production host only; Consent Mode decides; ad-platform sign-up conversions prepared and paused.")
print("written to", OUT_DIR)
