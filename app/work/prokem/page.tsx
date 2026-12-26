import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Layers3, ShoppingBag, Target, Workflow } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { advisorLink } from "@/components/advisor-link";

export const metadata = {
  title: "Prokem Afro-Caribbean Foods | Client Work",
  description: "How BuildGenie Labs brought brand identity, positioning, website design and e-commerce development together for Prokem Afro-Caribbean Foods.",
  alternates: { canonical: "/work/prokem" },
  openGraph: {
    title: "Prokem Afro-Caribbean Foods | BuildGenie Labs",
    description: "Brand strategy and a connected e-commerce experience for an Afro-Caribbean grocer serving customers across the UK.",
    url: "/work/prokem",
    type: "article",
  },
};

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>;
}

const deliverables = [
  { number: "01", icon: Target, title: "Brand identity", description: "A visual foundation for a specialist Afro-Caribbean food retailer." },
  { number: "02", icon: Layers3, title: "Positioning & messaging", description: "A clear way to communicate the range, sourcing and role of the business for its customers." },
  { number: "03", icon: Workflow, title: "Website design & development", description: "A digital storefront that carries the brand through discovery and product browsing." },
  { number: "04", icon: ShoppingBag, title: "E-commerce platform", description: "The online shopping experience that brings the catalogue and fulfilment journey together." },
];

export default function ProkemCaseStudyPage() {
  return (
    <main>
      <SiteHeader />
      <section className="case-study-hero">
        <div className="container">
          <div className="case-study-topline"><span>BRAND · DIGITAL · COMMERCE</span></div>
          <h1>Bringing the flavours<br />of home <span>closer to customers.</span></h1>
          <p className="case-study-intro">
            We worked with Prokem Afro-Caribbean Foods on its brand identity, positioning,
            website and online shop. The aim was simple: make the business easier
            to recognise and make the shopping experience easier to use.
          </p>
          <div className="case-study-hero-actions">
            <a className="button button-orange" href="https://prokemfoods.co.uk/" target="_blank" rel="noreferrer">
              Visit Prokem <ArrowUpRight size={17} />
            </a>
            <a className="case-study-scroll" href="#the-work">Explore the work <ArrowDownRight size={17} /></a>
          </div>
        </div>
        <div className="container case-study-brand-stage">
          <div className="case-study-brand-graphic">
            <Image src="/prokem-social-image.png" alt="Prokem Afro-Caribbean Foods: Authentic Flavours, Delivered" width={1344} height={768} />
          </div>
          <div className="case-study-stage-note">
            <span>PROJECT SCOPE</span>
            <strong>Brand strategy<br />+ Digital commerce</strong>
            <small>Brand, experience and engineering delivered together.</small>
          </div>
        </div>
      </section>

      <section className="case-study-context section-pad">
        <div className="container case-study-context-grid">
          <div><h2>A taste of home.<br /><span>Easier to find and order.</span></h2></div>
          <div>
            <p>
              Prokem is an Afro-Caribbean food retailer based in Preston and
              serving customers across the United Kingdom. Its online range
              brings together everyday staples, fresh produce, meat and
              poultry, fish, spices, pantry goods, drinks and more.
            </p>
            <p>
              The online shop brings together more than 200 products in clear categories.
              Customers can browse the range and find information about delivery
              and collection before placing an order.
            </p>
            <a className="inline-link" href="https://prokemfoods.co.uk/" target="_blank" rel="noreferrer">
              Explore the live storefront <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="case-study-work section-pad" id="the-work">
        <div className="container">
          <div className="section-heading">
            <div><h2>One connected brief.<br /><span>Four connected disciplines.</span></h2></div>
            <p>The brand and the website needed to tell the same story. We worked across the message, visual identity and online shop so customers get a more consistent experience from first impression to checkout.</p>
          </div>
          <div className="case-study-deliverables">
            {deliverables.map((item) => {
              const Icon = item.icon;
              return (
                <article className="case-study-deliverable" key={item.number}>
                  <div><span>{item.number}</span><Icon size={21} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="case-study-experience section-pad">
        <div className="container case-study-experience-grid">
          <div>
            <h2>From discovery<br /><span>to the doorstep.</span></h2>
            <p>
              We wanted customers to be able to find what they came for without having to
              work too hard. The shop organises products into familiar categories
              and makes delivery and collection details easier to find.
            </p>
          </div>
          <div className="case-study-experience-points">
            <div><span>01</span><p><strong>Find the right aisle</strong>Browse familiar categories, from fresh produce and fish to spices, flours and pantry staples.</p></div>
            <div><span>02</span><p><strong>Understand the offer</strong>Product details help customers understand what is available before they add it to their basket.</p></div>
            <div><span>03</span><p><strong>Know how fulfilment works</strong>Delivery and collection details help customers know what to expect after ordering.</p></div>
          </div>
        </div>
      </section>

      <section className="case-study-scope section-pad">
        <div className="container">
          <div className="case-study-scope-card">
            <div><h2>Position the business.<br /><span>Build the experience.</span></h2><p>We brought the brand, messaging, website and online shop together instead of treating them as separate pieces of work.</p></div>
            <div className="case-study-scope-stamp"><BrandMark /><span>THINK<br />BUILD<br />GROW</span></div>
          </div>
        </div>
      </section>

      <section className="case-study-cta section-pad">
        <div className="container case-study-cta-inner">
          <div><h2>Let&apos;s bring your<br /><span>next move together.</span></h2><p>Need help with your brand, website or online shop? Tell us what you&apos;re trying to achieve and we&apos;ll work out what kind of support makes sense.</p></div>
          <Link className="button button-orange" href={advisorLink("Brand, positioning & e-commerce", "Prokem case study")}>Explore your project with BuildGenie <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
