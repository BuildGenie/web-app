import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { advisorLink } from "@/components/advisor-link";
import {
  ArrowDown,
  ArrowUpRight,
  Blocks,
  ChartNoAxesCombined,
  Compass,
  Workflow,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Compass,
    title: "Strategy & direction",
    href: "/services/strategy",
    description:
      "Understand your market, define your offer and decide what to build next.",
    tags: ["Business strategy", "Go-to-market", "Product direction"],
  },
  {
    number: "02",
    icon: ChartNoAxesCombined,
    title: "Marketing & growth",
    href: "/services/marketing",
    description:
      "Reach the right customers with positioning, campaigns and content.",
    tags: ["User acquisition", "Growth marketing", "Brand & content"],
  },
  {
    number: "03",
    icon: Blocks,
    title: "Technology & products",
    href: "/services/technology",
    description:
      "Design and build digital products, websites and systems for your business.",
    tags: ["Product development", "Engineering", "AI & automation"],
  },
  {
    number: "04",
    icon: Workflow,
    title: "Execution & operations",
    href: "/services/specialist",
    description:
      "Bring in specialist support for the people, processes and work your project needs.",
    tags: ["Specialist services", "Customer experience", "Operations"],
  },
];

const steps = [
  ["01", "Understand", "We learn about your business, customers and the challenge you want to solve."],
  ["02", "Agree on a plan", "We define the priorities, scope and people needed for the work."],
  ["03", "Build and deliver", "We carry out the work and keep you informed as it progresses."],
  ["04", "Review and improve", "We review the work with you and agree on what comes next."],
];

export const metadata = {
  title: "BuildGenie Labs | Strategy, Growth, Technology & Execution",
  description: "BuildGenie Labs helps founders plan, build and launch with strategy, marketing and technology in one team.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "BuildGenie Labs | Strategy, Growth, Technology & Execution",
    description: "BuildGenie Labs helps founders plan, build and launch with strategy, marketing and technology in one team.",
    url: "/",
  },
};

export default function Home() {
  return (
    <main className="home-page">
      <SiteHeader />

      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <h1>A team to plan, build and <span>grow your business.</span></h1>
            <p className="hero-description">
              We help founders plan, build and launch. From business strategy
              and branding to websites, products and marketing, we bring the
              work together in one team.
            </p>
            <div className="hero-actions">
              <Link href={advisorLink("Start a project")} className="button button-orange">
                Discuss your project <ArrowUpRight size={17} />
              </Link>
              <Link href="#what-we-do" className="text-link">
                Explore what we do <ArrowDown size={16} />
              </Link>
            </div>
          </div>

          <article className="hero-project" id="clients">
            <p className="hero-project-label">Featured client work</p>
            <h2>Prokem Afro-Caribbean Foods</h2>
            <p>
              For this Afro-Caribbean food retailer, we brought brand identity,
              messaging and an online storefront together for customers across
              the UK.
            </p>
            <div className="hero-project-tags">
              <span>Brand identity</span>
              <span>Website</span>
              <span>E-commerce</span>
            </div>
            <div className="hero-project-links">
              <Link href="/work/prokem">Read the case study <ArrowUpRight size={16} /></Link>
              <a href="https://prokemfoods.co.uk/" target="_blank" rel="noreferrer">
                Visit Prokem <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="services section-pad" id="what-we-do">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>What we can<br /><span>help you do.</span></h2>
            </div>
            <p>Choose the support your business needs, from a focused project to work across several disciplines.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="tag-list">
                    {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <Link href={service.href} className="card-link" aria-label={`Explore ${service.title}`}>
                    Explore service <ArrowUpRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="container">
          <div className="section-heading approach-heading">
            <div>
              <h2>How we<br /><span>work together.</span></h2>
            </div>
            <p>Every engagement starts with your goals. Together, we agree on the scope and keep you involved throughout the work.</p>
          </div>
          <div className="steps-grid">
            {steps.map(([number, title, description]) => (
              <article className="step" key={number}>
                <div className="step-number">{number}<span /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ventures section-pad" id="ventures">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>BuildGenie also<br /><span>builds its own ventures.</span></h2>
            </div>
            <p>Our work is informed by the realities of building products, finding customers and growing businesses from the ground up.</p>
          </div>
          <div className="venture-grid">
            <article className="venture-card venture-maigie">
              <div className="venture-top"><span>01 / LEARNING TECHNOLOGY</span><span className="venture-arrow"><ArrowUpRight size={19} /></span></div>
              <div className="venture-art maigie-art">
                <Image className="maigie-logo" src="/maigie-logo.png" alt="Maigie" width={480} height={198} />
              </div>
              <div className="venture-info"><div><h3>Maigie</h3><p>A learning platform designed to support learners as they progress.</p></div><span>PRODUCT VENTURE</span></div>
              <Link className="venture-explore-link" href="/ventures/maigie">Explore Maigie <ArrowUpRight size={15} /></Link>
            </article>
            <article className="venture-card venture-cakkie">
              <div className="venture-top"><span>02 / FOOD & COMMUNITY</span><span className="venture-arrow"><ArrowUpRight size={19} /></span></div>
              <div className="venture-art cakkie-art">
                <Image className="cakkie-logo" src="/cakkie-logo.svg" alt="Cakkie" width={300} height={150} />
              </div>
              <div className="venture-info"><div><h3>Cakkie</h3><p>A social platform bringing cake enthusiasts and creators together.</p></div><span>PRODUCT VENTURE</span></div>
              <Link className="venture-explore-link" href="/ventures/cakkie">Explore Cakkie <ArrowUpRight size={15} /></Link>
            </article>
          </div>
          <div className="venture-index-actions"><p className="venture-disclaimer">These are BuildGenie-led ventures, not commissioned client work.</p><Link className="inline-link" href="/ventures">Explore all ventures <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>
      <section className="contact section-pad" id="contact">
        <div className="container contact-inner">
          <div className="contact-orbit"><div /><div /><div /></div>
          <div className="contact-content">
            <h2>What are you<br /><span>working towards?</span></h2>
            <p>Tell us where you are, what you&apos;re trying to achieve and what&apos;s getting in the way. We&apos;ll take it from there.</p>
            <Link href="/contact" className="button button-orange">Start a conversation <ArrowUpRight size={17} /></Link>
          </div>
          <div className="contact-side-note">GOOD THINGS<br />GET BUILT<br /><span>TOGETHER.</span></div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
