import Link from "next/link";
import { ArrowUpRight, CheckCircle2, type LucideIcon } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { advisorLink } from "@/components/advisor-link";
import { getPublicServices } from "@/lib/public-api";

export type ServiceOffer = {
  serviceSlug: string;
  packageSlug: string;
  name: string;
  type: string;
  price: string;
  timeline: string;
  description: string;
  deliverables: string[];
};
export type ServiceFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};
export type ServicePageConfig = {
  eyebrow: string;
  headline: string;
  highlight: string;
  intro: string;
  note: string;
  featuresHeading: string;
  featuresIntro: string;
  features: ServiceFeature[];
  offersHeading: string;
  offersIntro: string;
  offers: ServiceOffer[];
  process: { title: string; description: string }[];
  related: { title: string; description: string; href: string }[];
  ctaTitle: string;
  ctaHighlight: string;
  ctaText: string;
  ctaLabel: string;
};

export async function ServiceLandingPage({ config, publicPath }: { config: ServicePageConfig; publicPath: string }) {
  let catalogueAvailable = true;
  const backendServices = await getPublicServices().catch((error: unknown) => {
    console.error("Could not load the public service catalogue:", error);
    catalogueAvailable = false;
    return [];
  });
  const offers = config.offers.flatMap((offer) => {
    const service = backendServices.find((item) => item.slug === offer.serviceSlug);
    const match = service?.packages.find((pkg) => pkg.slug === offer.packageSlug);
    if (!match || match.configuration?.href !== publicPath) return [];
    const packageConfig = (match.configuration ?? {}) as Record<string, unknown>;
    const deliverables = packageConfig.deliverables;
    return [{
      ...offer,
      name: match.name,
      price: typeof packageConfig.displayPrice === "string" && packageConfig.displayPrice.trim() ? packageConfig.displayPrice : "Contact us for pricing",
      timeline: typeof packageConfig.timeline === "string" && packageConfig.timeline.trim() ? packageConfig.timeline : "Timeline agreed in scope",
      description: match.description ?? "",
      deliverables: Array.isArray(deliverables) && deliverables.every((item) => typeof item === "string") ? deliverables : offer.deliverables,
    }];
  });
  const additionalOffers = backendServices.flatMap(service => service.packages.flatMap(pkg => {
    if (pkg.configuration?.href !== publicPath || config.offers.some(offer => offer.serviceSlug === service.slug && offer.packageSlug === pkg.slug)) return [];
    const data = pkg.configuration;
    const deliverables = data.deliverables;
    return [{
      serviceSlug: service.slug, packageSlug: pkg.slug, name: pkg.name,
      type: pkg.billingCadence === "MONTHLY" ? "Monthly service" : "Service engagement",
      price: typeof data.displayPrice === "string" && data.displayPrice.trim() ? data.displayPrice : "Contact us for pricing",
      timeline: typeof data.timeline === "string" && data.timeline.trim() ? data.timeline : "Timeline agreed in scope",
      description: pkg.description ?? service.description ?? "",
      deliverables: Array.isArray(deliverables) && deliverables.every(item => typeof item === "string") ? deliverables : [],
    }];
  }));
  offers.push(...additionalOffers);
  const displayConfig = { ...config, offers };
  return (
    <main>
      <SiteHeader />
      <section className="service-detail-hero">
        <div className="container service-detail-hero-inner">
          <h1>{displayConfig.headline}<br /><span>{displayConfig.highlight}</span></h1>
          <p>{displayConfig.intro}</p>
          <div className="service-detail-hero-bottom">
            <span><i /> BUILT AROUND YOUR OUTCOME</span>
            <Link className="button button-orange" href={advisorLink(displayConfig.eyebrow)}>Discuss your project <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>
      <section className="service-detail-features section-pad">
        <div className="container">
          <div className="section-heading">
            <div><h2>{displayConfig.featuresHeading}</h2></div>
            <p>{displayConfig.featuresIntro}</p>
          </div>
          <div className="service-detail-feature-grid">
            {displayConfig.features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article className="service-detail-feature" key={feature.title}>
                  <div className="service-detail-feature-top"><span>0{index + 1}</span><Icon size={21} /></div>
                  <h3>{feature.title}</h3><p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="service-detail-offers section-pad">
        <div className="container">
          <div className="section-heading">
            <div><h2>{displayConfig.offersHeading}</h2></div>
            <p>{displayConfig.offersIntro}</p>
          </div>
          <div className="service-detail-offer-grid">
            {displayConfig.offers.map((offer, index) => (
              <article className="service-detail-offer" key={`${offer.serviceSlug}/${offer.packageSlug}`}>
                <div className="service-detail-offer-top"><span>0{index + 1} / {offer.type.toUpperCase()}</span><span>{offer.timeline}</span></div>
                <h3>{offer.name}</h3>
                <div className="service-detail-offer-price">{offer.price}</div>
                <p className="service-detail-offer-description">{offer.description}</p>
                {offer.deliverables.length > 0 && <><div className="service-detail-offer-includes">WHAT&apos;S INCLUDED</div>
                <ul>{offer.deliverables.map((item) => <li key={item}><CheckCircle2 size={16} />{item}</li>)}</ul></>}
                <Link href={advisorLink(displayConfig.eyebrow, offer.name)}>Request this engagement <ArrowUpRight size={15} /></Link>
              </article>
            ))}
          </div>
          {!catalogueAvailable && <p role="status">The service catalogue is temporarily unavailable. Please contact us for current offers.</p>}
          {catalogueAvailable && displayConfig.offers.length === 0 && <p>No offers are currently available. Please contact us to discuss your needs.</p>}
          <p className="service-detail-note">{displayConfig.note}</p>
        </div>
      </section>
      <section className="service-detail-process section-pad">
        <div className="container service-detail-process-grid">
          <div><h2>A clear plan.<br /><span>Work we own together.</span></h2><p>You&apos;ll know what we&apos;re working on, who&apos;s responsible and how each step connects to the result you&apos;re looking for.</p></div>
          <div className="service-detail-process-list">
            {displayConfig.process.map((step, index) => (
              <div key={step.title}><span>0{index + 1}</span><section><h3>{step.title}</h3><p>{step.description}</p></section></div>
            ))}
          </div>
        </div>
      </section>
      <section className="service-detail-related section-pad">
        <div className="container">
          <div className="section-heading">
            <div><h2>Other ways we can help.</h2></div>
            <p>If the project needs another skill, we can bring it in. We&apos;ll work out the right mix with you rather than asking you to figure it all out alone.</p>
          </div>
          <div className="service-detail-related-grid">
            {displayConfig.related.map((item) => (
              <Link href={item.href} className="service-detail-related-card" key={item.href}>
                <span><strong>{item.title}</strong><small>{item.description}</small></span><ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="service-detail-cta section-pad">
        <div className="container service-detail-cta-inner">
          <div><h2>{displayConfig.ctaTitle}<br /><span>{displayConfig.ctaHighlight}</span></h2><p>{displayConfig.ctaText}</p></div>
          <Link className="button button-orange" href={advisorLink(displayConfig.eyebrow)}>{displayConfig.ctaLabel} <ArrowUpRight size={17} /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
