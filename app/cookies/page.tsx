import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PreferencesButton } from "./preferences-button";
import { ANALYTICS_CONFIGURED } from "@/components/analytics-config";

export const metadata = {
  title: "Cookies & Analytics | BuildGenie Labs",
  description: "Information about browser storage and optional analytics on the BuildGenie Labs website.",
  alternates: { canonical: "/cookies" },
  openGraph: {
    type: "website",
    title: "Cookies & Analytics | BuildGenie Labs",
    description: "Information about browser storage, optional analytics and your privacy choices on the BuildGenie Labs website.",
    url: "/cookies",
  },
};

export default function CookiesPage() {
  const analyticsConfigured = ANALYTICS_CONFIGURED;

  return (
    <main>
      <SiteHeader />
      <section className="legal-hero">
        <div className="container">
          <h1>Cookies and <span>analytics</span></h1>
          <p>Effective 24 December 2026 · Last reviewed 24 December 2026</p>
        </div>
      </section>
      <section className="legal-content section-pad">
        <div className="container legal-document">
          <p className="legal-lead">
            BuildGenie keeps the website light. The Project Advisor does not need
            an account or an analytics cookie to work. Messages are sent to our
            backend and OpenAI to generate responses.
          </p>
          <h2>1. Essential browser storage</h2>
          <p>
            The site uses local storage to remember whether you have accepted or
            rejected optional analytics. It is not used to identify you or track
            visits across websites. The Project Advisor conversation is held in
            page memory and is cleared from the browser when the page session
            ends. If you submit an enquiry, a recent conversation excerpt is
            saved with it; see our <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <h2>2. Optional analytics</h2>
          <p>
            {analyticsConfigured
              ? "Google Tag Manager and the configured Google Analytics 4 destination are ready, but the tag manager only loads after you choose “Allow analytics”. You can reject it and still use the entire website."
              : "Google Analytics is not configured for this deployment. No optional analytics script is loaded."}
          </p>
          <p>
            If analytics is enabled, it helps us understand which pages and
            interactions are useful. The provider is Google; analytics data may
            be processed outside your country. Project Advisor message contents,
            names and email addresses are not sent as analytics data.
          </p>
          <p>
            Google Analytics 4 uses a first-party cookie or identifier. Analytics
            loads only after consent and may retain usage information according
            to the configured Google retention period.
          </p>
          <div className="cookie-preferences-card">
            <div>
              <strong>Analytics preference</strong>
              <p>Change whether this browser allows optional website analytics.</p>
            </div>
            {analyticsConfigured && <PreferencesButton />}
          </div>
          <h2>3. Change or withdraw consent</h2>
          <p>
            You can accept or reject optional analytics using the preference
            panel. Your choice is saved in this browser. Clearing browser
            storage also clears that saved preference.
          </p>
          <div className="legal-next">
            <Link className="inline-link" href="/privacy">Read our privacy information <ArrowUpRight size={16} /></Link>
            <Link className="button button-orange" href="/contact">Open Project Advisor <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
