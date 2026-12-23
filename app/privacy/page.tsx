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
          <p>Last updated: 24 December 2026</p>
        </div>
      </section>
      <section className="legal-content section-pad">
        <div className="container legal-document">
          <p className="legal-lead">
            This policy explains how Buildgenie Labs Ltd handles personal
            information when you browse this website, use the Project Advisor
            or contact us about our services. It does not cover our ventures&apos;
            separate websites or the client workspace, which may have their own
            privacy notices.
          </p>

          <h2>1. Who we are</h2>
          <p>
            Buildgenie Labs Ltd (&ldquo;BuildGenie Labs&rdquo;, &ldquo;we&rdquo;
            or &ldquo;us&rdquo;) is responsible for personal information
            collected through this website. Our address is Plot 545, Benue
            Crescent, AMAC-ACO Estate, Abuja, FCT, Nigeria. For privacy
            questions or requests, email{" "}
            <a href="mailto:hello@buildgenielabs.com">hello@buildgenielabs.com</a>.
          </p>

          <h2>2. Information we collect</h2>
          <p>
            <strong>Information you provide:</strong> your name, email address,
            company name, service interests and any details you include in an
            enquiry, email or Project Advisor conversation. An enquiry may also
            include a telephone number or other information you choose to share.
          </p>
          <p>
            <strong>Technical information:</strong> our website and its service
            providers may receive your IP address, browser and device
            information, requested pages, timestamps and other information
            needed to deliver and protect the service. If you allow analytics,
            information about page views and selected interactions may also be
            collected.
          </p>
          <p>
            We collect this information directly from you or automatically from
            your browser and the services used to operate the site. Providing
            enquiry details is voluntary, but we need sufficient contact
            information to respond.
          </p>

          <h2>3. Project Advisor conversations</h2>
          <p>
            Messages you send to the Advisor and relevant recent conversation
            context are sent through our backend to OpenAI to generate a reply.
            The conversation is displayed in your browser&apos;s page memory and
            is cleared there when you refresh or leave the page. That does not
            mean a provider cannot retain information in its own logs.
          </p>
          <p>
            Chatting alone does not create an enquiry in our lead records. If
            you submit the &ldquo;Work with us&rdquo; form, your contact details,
            service interest and up to the last 2,000 characters of the
            conversation, including Advisor replies, are saved with your enquiry
            for our team to review. Please do not enter passwords, payment
            details, sensitive personal information or confidential business
            information into the Advisor.
          </p>
          <p>
            BuildGenie does not use your conversation or enquiry to train AI
            models. OpenAI states that API data is not used to train its models
            by default unless the customer opts in; its abuse-monitoring logs
            may nevertheless retain content under its data controls. See{" "}
            <a href="https://developers.openai.com/api/docs/guides/your-data">OpenAI&apos;s API data documentation</a>.
          </p>

          <h2>4. Why we use information</h2>
          <p>
            We use information to operate and secure the website, generate
            Advisor replies, respond to enquiries, discuss potential work,
            send enquiry acknowledgements where configured, understand website
            usage if you consent to analytics, and meet applicable legal
            obligations.
          </p>
          <p>
            Where a legal basis is required, we rely on consent for optional
            analytics; steps taken at your request before an engagement where
            applicable; legitimate interests in responding to business
            enquiries, operating and securing the site, and providing the
            Advisor where those interests are not overridden by your rights;
            or compliance with a legal obligation. The appropriate basis depends
            on the circumstances and applicable law.
          </p>

          <h2>5. Cookies and analytics</h2>
          <p>
            We use local storage to remember your analytics choice. Google Tag
            Manager and Google Analytics are loaded only after you allow
            optional analytics. You can change your choice on the{" "}
            <Link href="/cookies">Cookies page</Link>. The website&apos;s
            analytics events are designed not to include Advisor message
            contents, names or email addresses.
          </p>

          <h2>6. Who receives information</h2>
          <p>
            Our authorised team may access enquiries to respond and manage
            potential engagements. We also use providers that process
            information to support the website and its services, including:
            Cloudflare for website delivery and infrastructure; OpenAI for
            Advisor responses; Google for optional analytics; and Brevo for
            enquiry acknowledgement emails when configured. Hosting, database,
            security and communications providers may also process information
            on our behalf.
          </p>
          <p>
            Information may also be disclosed to professional advisers or
            authorities where necessary or required by law. Links to other
            websites are subject to those websites&apos; own privacy notices.
          </p>

          <h2>7. International transfers</h2>
          <p>
            Our providers may process information outside Nigeria or the
            country in which you are located. International transfers are
            subject to applicable data-protection requirements. Contact us for
            information about the destinations and safeguards relevant to your
            data.
          </p>

          <h2>8. How long information is kept</h2>
          <p>
            Enquiries and any submitted conversation excerpt are stored in our
            lead records. The appropriate retention period depends on the
            purpose of the record, the status of an enquiry or engagement,
            applicable legal requirements and the need to resolve disputes or
            protect our rights. Provider logs and analytics information may
            follow different retention settings. Contact us for information
            about the period applicable to your information.
          </p>

          <h2>9. Security</h2>
          <p>
            We use measures such as access controls to help protect information.
            No website or transmission is completely secure; please use care
            when deciding what to share online.
          </p>

          <h2>10. Your rights and choices</h2>
          <p>
            Depending on applicable law, you may request access to or correction
            of your personal information, ask for deletion or restriction,
            object to certain processing, request a copy in a portable format,
            or exercise rights concerning solely automated decisions. These
            rights are subject to legal conditions and exceptions.
          </p>
          <p>
            You may withdraw analytics consent through the{" "}
            <Link href="/cookies">Cookies page</Link>. Withdrawal does not
            affect processing that occurred before it. To make a privacy
            request, email{" "}
            <a href="mailto:hello@buildgenielabs.com">hello@buildgenielabs.com</a>.
            We may need to verify your identity and will respond within the
            period required by applicable law.
          </p>
          <p>
            You may also contact the{" "}
            <a href="https://ndpc.gov.ng/contact/">Nigeria Data Protection Commission</a>{" "}
            or another competent data-protection authority if you have a
            complaint.
          </p>

          <h2>11. Children</h2>
          <p>
            This website is intended for business users and is not directed at
            children. If you believe a child has provided personal information
            to us, please contact us so that we can review the situation.
          </p>

          <h2>12. Changes and contact</h2>
          <p>
            We may update this policy as our practices or legal obligations
            change. The date above shows when this version was last updated.
            Contact{" "}
            <a href="mailto:hello@buildgenielabs.com">hello@buildgenielabs.com</a>{" "}
            with questions or requests.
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
