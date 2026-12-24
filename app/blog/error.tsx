"use client";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function BlogError({ reset }: { reset: () => void }) {
  return <main>
    <SiteHeader />
    <section className="blog-hero"><div className="container">
      <h1>Articles are temporarily unavailable.</h1>
      <p>Please try again shortly.</p>
      <button className="button button-dark blog-retry" type="button" onClick={reset}>Try again</button>
    </div></section>
    <SiteFooter />
  </main>;
}
