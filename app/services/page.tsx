import Link from "next/link";
import {
  ArrowUpRight,
  Blocks,
  ChartNoAxesCombined,
  Check,
  Compass,
  Workflow,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPublicServices } from "@/lib/public-api";

export const metadata = {
  title: "Services | BuildGenie Labs",
  description:
    "Explore strategy, validation, marketing, growth, technology and specialist execution services from BuildGenie Labs.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    title: "Services | BuildGenie Labs",
    description: "Explore validation, strategy, marketing, growth, technology, specialist execution and customer support services.",
    url: "/services",
  },
};

const capabilities = [
  {
    number: "01",
    icon: Compass,
    name: "Strategy & validation",
    intro: "Make better decisions before committing time and capital.",
    href: "/services/strategy",
    linkLabel: "Explore strategy & validation",
    offerings: [
      ["Idea validation", "Test the problem, audience and appetite before building further."],
      ["Market & customer research", "Understand the landscape, alternatives and people you need to reach."],
      ["Business & product strategy", "Turn what you learn into focused direction and practical priorities."],
      ["Go-to-market planning", "Define positioning, channels, launch sequence and measures of progress."],
    ],
  },
  {
    number: "02",
    icon: ChartNoAxesCombined,
    name: "Marketing & growth",
    intro: "Build a repeatable path from discovery to adoption and retention.",
    offerings: [
      ["Growth subscriptions", "Ongoing planning and execution with clear monthly deliverables and reporting."],
      ["User acquisition", "Campaigns and experiments designed to reach the right customers."],
      ["Brand & content", "Build a distinct voice and useful content across the channels that matter."],
      ["Social media management", "Consistent publishing, community presence and channel management."],
    ],
    href: "/services/marketing",
    linkLabel: "Explore marketing & growth",
  },
  {
    number: "03",
    icon: Blocks,
    name: "Technology & products",
    intro: "Use technology to solve real problems and create better experiences.",
    href: "/services/technology",
    linkLabel: "Explore technology & products",
    offerings: [
      ["Product design & development", "Shape and deliver digital products from first release to scale."],
      ["Web & mobile engineering", "Build reliable web and mobile experiences for your customers."],
      ["AI & automation", "Apply AI and automation where they create practical business value."],
      ["Technical advisory", "Get experienced guidance on architecture, teams and technical decisions."],
    ],
  },
  {
    number: "04",
    icon: Workflow,
    name: "Specialist execution",
    intro: "Bring focused expertise into the business when it is needed.",
    offerings: [
      ["Design & creative", "Campaign assets, visual systems and product communication."],
      ["Customer support", "Support workflows, help content and customer feedback loops."],
      ["Performance marketing", "Campaign architecture, testing, optimisation and reporting."],
      ["Operations support", "Improve the workflows and coordination behind consistent delivery."],
    ],
    href: "/services/specialist",
    linkLabel: "Explore specialist services",
  },
];

const engagementTypes = [
  {
    number: "01",
    title: "Validate",
    description:
      "A focused, one-off engagement to test an idea, proposition or market before making a bigger commitment.",
    href: "/services/validate",
    linkLabel: "Explore validation",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "A structured strategy engagement that creates direction, priorities and an actionable roadmap.",
    href: "/services/strategy",
    linkLabel: "Explore strategy",
  },
  {
    number: "03",
    title: "Grow",
    description:
      "Monthly subscriptions for consistent marketing execution, acquisition activity and learning.",
    href: "/services/marketing",
    linkLabel: "Explore growth programmes",
  },
  {
    number: "04",
    title: "Specialist",
    description:
      "Clearly scoped projects for a specific capability, deliverable or operational need.",
    href: "/services/specialist",
    linkLabel: "Explore specialist services",
  },
  {
    number: "05",
    title: "Support",
    description:
      "Customer support services that can be included in a plan or engaged as an add-on.",
    href: "/services/support",
    linkLabel: "Explore customer support",
  },
];

export default async function ServicesPage() {
  let catalogueAvailable = true;
  const catalogue = await getPublicServices().catch((error: unknown) => {
    console.error("Could not load the public service catalogue:", error);
    catalogueAvailable = false;
    return [];
  });
  const offers = catalogue.filter(service => service.packages.length > 0);
  const availablePaths = new Set(offers.flatMap(service => service.packages.flatMap(pkg => typeof pkg.configuration?.href === "string" ? [pkg.configuration.href] : [])));
  const publicPaths = new Set(["/services", "/services/validate", "/services/strategy", "/services/marketing", "/services/technology", "/services/specialist", "/services/support"]);
  return (
    <main>
      <SiteHeader />

      <section className="services-hero">
        <div className="container services-hero-inner">
          <h1>From the first question<br />to <span>what comes next.</span></h1>
          <p>
            From validating an idea to finding customers or building a product, explore the support that fits your next priority.
          </p>
          <div className="services-hero-meta">
            <span>THINK CLEARLY</span><i /><span>BUILD INTENTIONALLY</span><i /><span>GROW CONSISTENTLY</span>
          </div>
        </div>
      </section>

      <section className="engagements section-pad" id="catalogue">
        <div className="container">
          <div className="section-heading">
            <div><h2>Explore the catalogue.</h2></div>
            <p>Browse available services, deliverables and guide prices.</p>
          </div>
          {!catalogueAvailable && <p role="status">The service catalogue is temporarily unavailable. Please contact us for current offers.</p>}
          {catalogueAvailable && offers.length === 0 && <p>No offers are currently available. Please contact us to discuss your needs.</p>}
          <div className="engagement-grid">
            {[...offers].sort((a, b) => { const rank = (name: string) => /growth strategy/i.test(name) ? 0 : /hybrid engagement/i.test(name) ? 1 : /specialist/i.test(name) ? 99 : 2; return rank(a.name) - rank(b.name); }).map(service => <article className={`engagement-card${/specialist/i.test(service.name) ? " engagement-card-specialist" : ""}`} key={service.id}>
              <div className="catalogue-card-heading">
                <span className="catalogue-eyebrow">SERVICE AREA</span>
                <h3>{service.name}</h3>
                {service.description && <p>{service.description}</p>}
              </div>
              <div className="catalogue-packages">{service.packages.map(pkg => {
                const config = pkg.configuration ?? {};
                const href = typeof config.href === "string" && publicPaths.has(config.href) ? config.href : "/services";
                const price = typeof config.displayPrice === "string" && config.displayPrice.trim() ? config.displayPrice : "Contact us for pricing";
                const timeline = typeof config.timeline === "string" ? config.timeline.trim() : "";
                const deliverables = Array.isArray(config.deliverables) && config.deliverables.every(item => typeof item === "string") ? config.deliverables : [];
                return <div className="catalogue-package" key={pkg.id}>
                  <div className="catalogue-package-title">
                    <h4>{pkg.name}</h4>
                    <span>{price}</span>
                  </div>
                  {timeline && <span className="catalogue-timeline">{timeline}</span>}
                  {pkg.description && <p>{pkg.description}</p>}
                  {deliverables.length > 0 && <ul>{deliverables.map(item => <li key={item}>{item}</li>)}</ul>}
                  {href !== "/services" && <Link href={href}>View service <ArrowUpRight size={14}/></Link>}
                </div>;
              })}</div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="capability-list section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>Connected capabilities.<br /><span>Practical outcomes.</span></h2>
            </div>
            <p>
              Start with the problem. We’ll scope the right combination of skills and support.
            </p>
          </div>

          <div className="capability-stack">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  className="capability-row"
                  id={item.number === "02" ? "marketing-growth" : undefined}
                  key={item.number}
                >
                  <div className="capability-heading">
                    <span className="capability-number">{item.number}</span>
                    <span className="capability-icon"><Icon size={22} /></span>
                    <h3>{item.name}</h3>
                    <p>{item.intro}</p>
                    {item.href && (
                      <Link className="capability-link" href={item.href}>
                        {item.linkLabel} <ArrowUpRight size={15} />
                      </Link>
                    )}
                  </div>
                  <div className="capability-offerings">
                    {item.offerings.map(([title, detail]) => (
                      <div className="offering" key={title}>
                        <span className="offering-check"><Check size={14} /></span>
                        <div><h4>{title}</h4><p>{detail}</p></div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="engagements section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>Start where you are.<br /><span>Choose what you need.</span></h2>
            </div>
            <p>
              Choose a focused engagement or ongoing support, depending on the outcome you need.
            </p>
          </div>

          <div className="engagement-grid">
            {engagementTypes.filter((item) => availablePaths.has(item.href)).map((item) => (
              <article className="engagement-card" key={item.number}>
                <div className="engagement-top"><span>{item.number}</span></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link href={item.href}>{item.linkLabel} <ArrowUpRight size={16} /></Link>
              </article>
            ))}
          </div>
          {catalogueAvailable && availablePaths.size === 0 && <p>No engagement offers are currently available.</p>}
        </div>
      </section>

      <section className="services-cta section-pad">
        <div className="container services-cta-inner">
          <div>
            <h2>Not sure what you need<br /><span>just yet?</span></h2>
            <p>
              Tell us what you need to achieve. We’ll help you work out the next step.
            </p>
          </div>
          <Link className="button button-orange" href="/contact">
            Talk to BuildGenie <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
