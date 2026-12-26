
import Link from "next/link";
import { ArrowUpRight, Compass, Layers3, Lightbulb, Target, Workflow } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { advisorLink } from "@/components/advisor-link";

export const metadata = {
  title: "About | BuildGenie Labs",
  description: "Meet BuildGenie Labs: a team helping founders and businesses work through challenges, build products and move good ideas forward.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: "About BuildGenie Labs | Building Partner for Founders",
    description: "Get to know BuildGenie Labs: a building partner connecting business strategy, marketing, technology and execution.",
    url: "/about",
  },
};

const principles = [
  { icon: Target, title: "Start with the outcome", description: "Before we recommend work, we want to understand what needs to be different for the business." },
  { icon: Layers3, title: "Connect the moving parts", description: "A product promise, the way it's marketed and the experience customers get should make sense together." },
  { icon: Workflow, title: "Stay close to execution", description: "We don't want to hand over a plan and disappear. We stay involved in the work we've agreed to deliver." },
  { icon: Lightbulb, title: "Learn as we build", description: "We pay attention to what customers do and what the work tells us. Then we use that to make the next decision." },
];

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>;
}

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div>
            <h1>Built for founders.<br /><span>Committed to the work.</span></h1>
            <p>BuildGenie Labs works with people building businesses. We help make sense of the next challenge, decide what needs to happen and bring the right mix of strategy, marketing, technology and hands-on delivery to get it done.</p>
            <Link className="button button-orange" href={advisorLink("Start a project")}>Work with us <ArrowUpRight size={17} /></Link>
          </div>
          <div className="about-hero-art" aria-label="BuildGenie Labs connected capabilities">
            <div className="about-art-ring about-ring-one" /><div className="about-art-ring about-ring-two" />
            <div className="about-art-core"><BrandMark /><span>BUILD<br />WITH INTENT</span></div>
            <div className="about-art-label label-one">STRATEGY</div><div className="about-art-label label-two">GROWTH</div>
            <div className="about-art-label label-three">TECHNOLOGY</div><div className="about-art-label label-four">EXECUTION</div>
          </div>
        </div>
      </section>

      <section className="about-belief section-pad">
        <div className="container about-belief-grid">
          <div><h2>Good ideas need a clear route<br /><span>from decision to delivery.</span></h2></div>
          <div>
            <p>Building a business can mean juggling a lot of different people and priorities: working out what customers need, deciding what to build, finding those customers and keeping the operation moving. When every part sits with a different provider, the work can become harder to coordinate than it needs to be.</p>
            <p>We started BuildGenie to make that work feel more connected. We bring clear thinking and practical execution together, so a plan doesn&apos;t end as a document and good ideas have a better chance of becoming real.</p>
          </div>
        </div>
      </section>

      <section className="about-principles section-pad">
        <div className="container">
          <div className="section-heading">
            <div><h2>Clear thinking.<br /><span>Useful work.</span></h2></div>
            <p>This is what we try to bring to every project and every working relationship.</p>
          </div>
          <div className="about-principles-grid">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return <article className="about-principle-card" key={principle.title}>
                <div><span>0{index + 1}</span><Icon size={21} /></div>
                <h3>{principle.title}</h3><p>{principle.description}</p>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="about-model section-pad">
        <div className="container about-model-grid">
          <div>
            <h2>One partner.<br /><span>Defined ways to work together.</span></h2>
            <p>We aren&apos;t a marketing agency that only runs campaigns, or a consultancy that leaves you with a presentation and a to-do list. Depending on what your business needs, we can help test an idea, set direction, build the product, reach customers or take on specialist work.</p>
          </div>
          <div className="about-model-list">
            <div><Compass size={19} /><span><b>Think</b>Research, validation, strategy and direction.</span></div>
            <div><Target size={19} /><span><b>Reach</b>Positioning, marketing, acquisition and customer insight.</span></div>
            <div><Layers3 size={19} /><span><b>Build</b>Digital products, technology and connected systems.</span></div>
            <div><Workflow size={19} /><span><b>Deliver</b>Specialist execution, operations and customer support.</span></div>
          </div>
        </div>
      </section>

      <section className="about-ventures section-pad">
        <div className="container about-ventures-inner">
          <div><h2>We build alongside<br /><span>the businesses we support.</span></h2>
            <p>We&apos;re building products ourselves. Working on Maigie and Cakkie keeps us close to the real work: making product decisions, listening to users, earning trust and improving something over time.</p>
          </div>
          <div className="about-venture-links">
            <Link href="/ventures/maigie"><span><b>Maigie</b><small>An intelligent learning environment.</small></span><ArrowUpRight size={18} /></Link>
            <Link href="/ventures/cakkie"><span><b>Cakkie</b><small>A social platform for cake enthusiasts.</small></span><ArrowUpRight size={18} /></Link>
            <Link className="about-ventures-all" href="/ventures">Explore all ventures <ArrowUpRight size={15} /></Link>
            <p>BuildGenie-led ventures, not commissioned client case studies.</p>
          </div>
        </div>
      </section>

      <section className="about-cta section-pad">
        <div className="container about-cta-inner">
          <div><h2>Tell us what&apos;s not working.<br /><span>Let&apos;s work out what to do next.</span></h2></div>
          <Link className="button button-orange" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
