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
          <p>Last updated: 24 December 2026</p>
        </div>
      </section>
      <section className="legal-content section-pad">
        <div className="container legal-document">
          <p className="legal-lead">
            These terms govern your use of the BuildGenie Labs website and
            Project Advisor. They do not replace a proposal or agreement for
            a specific client engagement.
          </p>

          <h2>1. About us and these terms</h2>
          <p>
            This website is operated by Buildgenie Labs Ltd
            (&ldquo;BuildGenie Labs&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;),
            Plot 545, Benue Crescent, AMAC-ACO Estate, Abuja, FCT, Nigeria.
            Contact us at{" "}
            <a href="mailto:hello@buildgenielabs.com">hello@buildgenielabs.com</a>.
          </p>
          <p>
            By accessing or using this website you agree to these terms. If you
            are using it on behalf of an organisation, you represent that you
            have authority to do so. If you do not agree, please do not use
            the website.
          </p>

          <h2>2. Scope and other agreements</h2>
          <p>
            These terms apply to this public website and the Project Advisor.
            Other websites, products, the client workspace and individual
            engagements may have separate terms or notices. If a signed client
            agreement conflicts with these website terms in relation to that
            engagement, the client agreement governs that engagement, subject
            to applicable law.
          </p>

          <h2>3. Website information and availability</h2>
          <p>
            Website information is general and does not constitute legal,
            financial, investment or other professional advice. Service
            descriptions, examples, prices and timelines are guides and may
            change. They do not guarantee availability or constitute a
            binding offer.
          </p>
          <p>
            We may update, suspend or discontinue website features for
            maintenance, security or other reasons. We cannot guarantee
            uninterrupted, secure or error-free access.
          </p>

          <h2>4. Project Advisor</h2>
          <p>
            The Project Advisor uses automated systems and may produce incomplete,
            outdated or inaccurate output. It does not establish a client
            relationship, make binding commitments or replace professional
            advice. Check information independently before relying on it, and
            do not submit passwords, sensitive personal information or
            confidential business information. Our{" "}
            <Link href="/privacy">Privacy Policy</Link> explains how Advisor
            messages and submitted enquiries are handled.
          </p>

          <h2>5. Enquiries and engagements</h2>
          <p>
            An enquiry or Advisor conversation does not by itself create a
            client relationship or require us to accept work. The agreed
            proposal or contract should set out the scope, deliverables, fees,
            payment schedule, timing, responsibilities and acceptance process.
          </p>
          <p>
            Changes to scope, expenses, taxes, cancellation, refunds and
            termination are addressed in the applicable engagement agreement,
            subject to rights that cannot be excluded under applicable law.
            We do not guarantee particular commercial, search-ranking or
            business results.
          </p>

          <h2>6. Acceptable use</h2>
          <p>
            You must not use the website unlawfully, impersonate someone,
            submit information you have no right to share, interfere with the
            service, introduce malicious code, bypass access controls or
            overload the website or Advisor with automated requests.
          </p>
          <p>
            We may restrict access where reasonably necessary to protect the
            website, its users or our services, or to comply with law.
          </p>

          <h2>7. Information you submit</h2>
          <p>
            You are responsible for the information you submit and for having
            the rights and permissions needed to share it. Submitting an
            enquiry does not transfer ownership of your information to us. We
            handle personal information as described in our{" "}
            <Link href="/privacy">Privacy Policy</Link>. An enquiry alone does
            not create a separate confidentiality agreement.
          </p>

          <h2>8. Intellectual property</h2>
          <p>
            The website&apos;s content, branding, designs and software are
            owned by us or used with permission, unless indicated otherwise.
            You may view and print pages for personal or internal business
            evaluation. Other copying, distribution or commercial use requires
            permission unless allowed by law.
          </p>
          <p>
            Third-party names and marks belong to their respective owners.
            Ownership and permitted use of client deliverables are determined
            by the applicable engagement agreement.
          </p>

          <h2>9. Third-party services and links</h2>
          <p>
            The website may link to third-party services or use third-party tools.
            We do not control their content or availability. Your use of those
            services is subject to their own terms and privacy notices.
          </p>

          <h2>10. Disclaimers</h2>
          <p>
            The website and Project Advisor are provided on an “as is” and
            “as available” basis to the extent permitted by law. We do not promise
            uninterrupted availability or that information will always be complete,
            accurate or suitable for a particular purpose.
          </p>

          <h2>11. Liability and statutory rights</h2>
          <p>
            To the extent permitted by applicable law, BuildGenie Labs excludes
            liability for indirect or consequential loss arising from use of the
            website or reliance on Advisor output. Nothing in these terms limits
            liability or rights that cannot lawfully be limited or excluded.
            Liability for an engagement is addressed in its applicable
            agreement and mandatory law.
          </p>

          <h2>12. Privacy and cookies</h2>
          <p>
            Personal information is handled according to our
            <Link href="/privacy"> Privacy Policy</Link>. Cookie and analytics
            choices are explained on our <Link href="/cookies">Cookies page</Link>.
          </p>

          <h2>13. Changes to these terms</h2>
          <p>
            We may update these terms when the website, services or legal
            requirements change. The date above identifies the current version.
            Changes to website terms do not by themselves amend a signed
            engagement agreement.
          </p>

          <h2>14. Governing law and disputes</h2>
          <p>
            These website terms are governed by the laws of the Federal
            Republic of Nigeria, subject to mandatory rights under any other
            applicable law. If you have a concern, please contact us first.
            Any dispute-resolution provisions for a client engagement are set
            out in the applicable agreement.
          </p>

          <h2>15. Contact</h2>
          <p>
            Email{" "}
            <a href="mailto:hello@buildgenielabs.com">hello@buildgenielabs.com</a>{" "}
            or write to Buildgenie Labs Ltd, Plot 545, Benue Crescent, AMAC-ACO
            Estate, Abuja, FCT, Nigeria.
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
