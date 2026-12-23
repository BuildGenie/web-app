import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Privacy | BuildGenie Labs",
  description: "How BuildGenie Labs collects, uses, shares and protects personal information.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    title: "Privacy | BuildGenie Labs",
    description: "How BuildGenie Labs collects, uses, shares and protects personal information.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main>
      <SiteHeader />
      <section className="legal-hero">
        <div className="container">
          <h1>Privacy <span>Policy</span></h1>
          <p>Effective 24 December 2026 · Last reviewed 24 December 2026</p>
        </div>
      </section>
      <section className="legal-content section-pad">
        <div className="container legal-document">
          <p className="legal-lead">
            This policy explains how BuildGenie Labs collects and processes
            personal information through this website and the Project Advisor.
            It does not replace the privacy notice included in a specific
            contract or service.
          </p>

          <h2>1. Who is responsible for this data</h2>
          <p>
            BuildGenie Labs is the organisation responsible for processing
            personal information collected through this website. For privacy
            questions or requests, contact
            <a href="mailto:hello@buildgenielabs.com"> hello@buildgenielabs.com</a>.
          </p>

          <h2>2. Information we collect</h2>
          <p>
            We may collect your name, email address, company name, telephone
            number, service interests, submitted text and recent Project Advisor
            conversation context.
          </p>
          <p>
            Advisor messages are sent to BuildGenie&apos;s backend and OpenAI to
            produce a response. They remain in the page session and are not saved
            as an enquiry unless you submit the “Work with us” form. Do not send
            passwords, payment details, confidential information or other sensitive
            personal data through the Advisor.
          </p>
          <p>
            We also receive limited technical and usage information when a browser
            visits the website. This may include an IP address, device and browser
            information, page requests, referring page and interaction events.
          </p>

          <h2>3. How we use information</h2>
          <p>
            We use personal information to provide and operate the website,
            respond to enquiries, assess and manage potential engagements,
            maintain service and security records, comply with legal obligations,
            and improve the website and enquiries process.
          </p>

          <h2>4. Legal bases for processing</h2>
          <p>
            Where applicable data-protection law requires a legal basis, we rely
            on consent for optional analytics, contract steps or legitimate
            interests for operating and securing the website and handling
            business enquiries, and legal obligations where relevant.
          </p>

          <h2>5. Optional analytics</h2>
          <p>
            Google Tag Manager and the connected Google Analytics 4 measurement
            destination are loaded only after you actively allow optional
            analytics. Rejecting analytics prevents the tag manager from loading.
          </p>
          <p>
            When enabled with your permission, analytics can record page views and
            selected interactions. Advisor message contents, names and email
            addresses are not included in analytics events.
          </p>

          <h2>6. Browser storage and retention</h2>
          <p>
            We use browser storage to record the optional analytics choice.
            Project Advisor conversations are held in page memory and are cleared
            when the page session ends. Submitted enquiries are retained for a
            reasonable period for sales follow-up, account and legal records, and
            are deleted or anonymised when no longer needed.
          </p>

          <h2>7. Service providers and international transfers</h2>
          <p>
            We use service providers for hosting, application infrastructure,
            OpenAI-powered chat responses, analytics with consent, and email
            communications. Providers may process data outside the country where
            you live. We use contractual and technical measures appropriate to
            the transfer.
          </p>
          <p>
            Google Analytics is provided by Google if you opt in. OpenAI receives
            Project Advisor message context to generate a response. Email
            applications and providers handle messages that you choose to send.
          </p>

          <h2>8. Data sharing and security</h2>
          <p>
            We do not sell personal information. We may share it with staff,
            service providers and professional advisers where needed for the
            purposes described here, or where required by law.
          </p>
          <p>
            We use access controls and appropriate technical and organisational
            measures, but no internet or storage system can be guaranteed
            completely secure.
          </p>

          <h2>9. Your rights and choices</h2>
          <p>
            You can reject optional analytics or change your preference from
            the <Link href="/cookies">cookies page</Link>. Subject to applicable
            law, you may ask for access, correction, deletion or restriction,
            object to certain processing, or request data portability. You may
            withdraw consent without affecting earlier processing.
          </p>
          <p>
            To make a request, email
            <a href="mailto:hello@buildgenielabs.com"> hello@buildgenielabs.com</a>.
            We may need to verify your identity. If applicable law gives you a
            right to complain to a data-protection authority, you may do so.
          </p>

          <h2>10. Children and updates</h2>
          <p>
            This website is intended for business users and is not directed at
            children. We may update this policy when our practices or legal
            obligations change. The date at the top will identify the latest
            review.
          </p>

          <div className="legal-next">
            <Link className="inline-link" href="/cookies">Read our cookie information <ArrowUpRight size={16} /></Link>
            <Link className="button button-orange" href="/contact">Open Project Advisor <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
