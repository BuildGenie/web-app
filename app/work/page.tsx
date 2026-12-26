import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Layers3, ShoppingBag, Target, Workflow } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Selected Client Work | BuildGenie Labs",
  description: "See how BuildGenie has brought brand, messaging, websites and e-commerce together for a client.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    title: "Selected Client Work | BuildGenie Labs",
    description: "See how BuildGenie connects strategy, brand and technology in practical client engagements.",
    url: "/work",
  },
};

const deliverables = [
  { icon: Target, title: "Brand identity", description: "A visual identity that gives Prokem a consistent way to show up." },
  { icon: Layers3, title: "Positioning & messaging", description: "Messaging that explains what Prokem offers and who it serves." },
  { icon: Workflow, title: "Website design & development", description: "A website that helps customers move from discovering the range to choosing what they need." },
  { icon: ShoppingBag, title: "E-commerce platform", description: "An online shop where customers can browse the range and place orders." },
];

export default function WorkPage() {
  return (
    <main>
      <SiteHeader />
      <section className="work-index-hero">
        <div className="container">
          <h1>Thoughtful work.<br /><span>Built to move businesses forward.</span></h1>
          <p>Good client work should make a difference to the business and to the people it serves. This project brought Prokem&apos;s brand, messaging and online shop together in one customer experience.</p>
          <div className="work-index-meta"><span>CLIENT ENGAGEMENTS</span><span>STRATEGY · BRAND · DIGITAL · EXECUTION</span></div>
        </div>
      </section>

      <section className="work-featured section-pad">
        <div className="container">
          <article className="work-featured-card">
            <div className="work-featured-art">
              <Image src="/prokem-social-image.png" alt="Prokem Afro-Caribbean Foods: Authentic Flavours, Delivered" width={1344} height={768} />
            </div>
            <div className="work-featured-copy">
              <div className="work-featured-topline"><span>01 / FOOD & E-COMMERCE</span><span>FEATURED CASE STUDY</span></div>
              <h2>Prokem Afro-Caribbean Foods</h2>
              <p>We worked with Prokem to bring its brand and online shop together, giving customers across the UK a clearer way to discover and buy its Afro-Caribbean food range.</p>
              <div className="work-featured-deliverables">
                {deliverables.map((item) => {
                  const Icon = item.icon;
                  return <div key={item.title}><Icon size={17} /><span><strong>{item.title}</strong><small>{item.description}</small></span></div>;
                })}
              </div>
              <div className="work-featured-actions">
                <Link className="button button-orange" href="/work/prokem">Explore the case study <ArrowUpRight size={16} /></Link>
                <a href="https://prokemfoods.co.uk/" target="_blank" rel="noreferrer">Visit Prokem <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="work-proof section-pad">
        <div className="container work-proof-grid">
          <div><h2>Not isolated outputs.<br /><span>A connected experience.</span></h2></div>
          <div>
            <p>For Prokem, a new website on its own wouldn&apos;t have been the whole job. The brand, the way the business talks about its products and the online shopping experience all needed to work together. That&apos;s what we set out to do.</p>
            <p>That&apos;s how we like to work: understand the business first, then bring the right skills together around what its customers need.</p>
            <Link className="inline-link" href="/services">Explore BuildGenie capabilities <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="work-ventures section-pad">
        <div className="container work-ventures-inner">
          <div><h2>We build our own<br /><span>ventures, too.</span></h2><p>We&apos;re also building Maigie and Cakkie. Working on our own products gives us a first-hand view of the choices and trade-offs that come with building for real people.</p></div>
          <Link className="button button-dark" href="/ventures">Explore our ventures <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="work-index-cta section-pad">
        <div className="container">
          <h2>Let&apos;s make the work<br /><span>matter to the outcome.</span></h2>
          <p>Tell us what you&apos;re trying to build and where you need a hand. We&apos;ll talk it through and help you decide what to do next.</p>
          <Link className="button button-orange" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
