import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Terms of Use | BuildGenie Labs",
  description: "Terms governing use of the BuildGenie Labs website and services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="legal-hero">
        <div className="container">
          <h1>Terms of <span>Use</span></h1>
          <p>Effective 24 December 2026 · Last reviewed 24 December 2026</p>
        </div>
      </section>
      <section className="legal-content section-pad">
        <div className="container legal-document">
          <p className="legal-lead">
            These terms govern access to and use of the BuildGenie Labs website.
            They do not replace the scope, contract or proposal for a specific
            engagement.
          </p>

          <h2>1. Acceptance of these terms</h2>
          <p>
            By using this website, you agree to these terms. If you do not agree,
            do not use the website or submit information through it.
          </p>

          <h2>2. Website information</h2>
          <p>
            Information on this website is for general business information.
            It is not legal, financial, investment or professional advice.
            Prices, programme outlines and service descriptions may change and
            are subject to a written proposal or contract.
          </p>

          <h2>3. Project Advisor</h2>
          <p>
            The Project Advisor uses automated systems and may produce incomplete,
            outdated or inaccurate output. It does not establish a client
            relationship or constitute an offer. Do not submit confidential or
            sensitive information. You remain responsible for independently
            checking any recommendation before acting on it.
          </p>

          <h2>4. Enquiries and engagements</h2>
          <p>
            Submitting an enquiry does not create a contract or require us to
            provide work. An engagement begins only after the parties agree and
            sign a written proposal or agreement defining scope, deliverables,
            fees, payment terms, timing and responsibilities.
          </p>
          <p>
            Cancellation, change, refund and termination rights apply only to
            the terms in the applicable signed agreement.
          </p>

          <h2>5. Intellectual property</h2>
          <p>
            Unless stated otherwise, BuildGenie Labs owns or licenses the website,
            branding, text, graphics, videos, designs and software made available
            through it. You may view and print pages for personal or internal
            business evaluation. You may not reproduce, sell, modify or distribute
            website content without prior written permission.
          </p>
          <p>
            Ownership of work produced for a client is determined by the applicable
            signed engagement agreement.
          </p>

          <h2>6. Acceptable use</h2>
          <p>
            You must not misuse the website, interfere with its operation,
            attempt unauthorised access, introduce malicious code, scrape protected
            data, impersonate another person or use the site for unlawful purposes.
          </p>

          <h2>7. Confidential information</h2>
          <p>
            General use of the website does not require disclosure of confidential
            information. Where confidential information is shared before or during
            an engagement, use and handling must be governed by an applicable
            confidentiality provision or agreement.
          </p>

          <h2>8. Third-party services and links</h2>
          <p>
            The website may link to third-party services or use third-party tools.
            BuildGenie Labs is not responsible for third-party content, availability,
            security or policies. Your use of those services is subject to their
            own terms.
          </p>

          <h2>9. Disclaimers</h2>
          <p>
            The website and Project Advisor are provided on an “as is” and
            “as available” basis to the extent permitted by law. We do not promise
            uninterrupted availability or that information will always be complete,
            accurate or suitable for a particular purpose.
          </p>

          <h2>10. Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, BuildGenie Labs
            excludes liability for indirect or consequential loss arising from use
            of the website or reliance on automated output. Nothing excludes
            liability that cannot lawfully be excluded.
          </p>

          <h2>11. Privacy</h2>
          <p>
            Personal information is handled according to our
            <Link href="/privacy"> Privacy Policy</Link>. Cookie and analytics
            choices are explained on our <Link href="/cookies">Cookies page</Link>.
          </p>

          <h2>12. Changes and governing law</h2>
          <p>
            We may update these terms when the website or its services change.
            The date at the top identifies the latest review. Applicable law and
            jurisdiction for a specific engagement will be stated in the signed
            engagement agreement.
          </p>

          <h2>13. Contact</h2>
          <p>
            Questions about these terms should be sent to
            <a href="mailto:hello@buildgenielabs.com"> hello@buildgenielabs.com</a>.
          </p>

          <div className="legal-next">
            <Link className="inline-link" href="/privacy">Read the Privacy Policy <ArrowUpRight size={16} /></Link>
            <Link className="inline-link" href="/cookies">Read the Cookies page <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
