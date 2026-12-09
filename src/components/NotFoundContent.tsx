"use client";

import { LocalLink, useT } from "@/i18n/client";

export function NotFoundContent() {
  const t = useT("common").notFound;
  return (
    <main className="wrap min-h-[65svh] pb-24 pt-40">
      <p className="text-label text-muted">404</p>
      <h1 className="text-h1 mt-6">{t.title}</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">{t.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <LocalLink href="/" className="cta cta-solid">
          {t.home}
        </LocalLink>
        <LocalLink href="/news" className="cta cta-quiet">
          {t.browseNews}
        </LocalLink>
      </div>
    </main>
  );
}
