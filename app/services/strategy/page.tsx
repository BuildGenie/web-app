import { Target, Route, ChartNoAxesCombined, Compass } from "lucide-react";
import { ServiceLandingPage, type ServicePageConfig } from "@/components/service-landing-page";

export const metadata = {
  title: "Strategy & Go-to-Market | BuildGenie Labs",
  description: "Turn customer insight and business priorities into positioning, growth strategy and go-to-market plans.",
  alternates: { canonical: "/services/strategy" },
  openGraph: {
    type: "website",
    title: "Strategy & Go-to-Market | BuildGenie Labs",
    description: "Turn customer insight and business priorities into positioning, growth strategy and go-to-market plans.",
    url: "/services/strategy",
  },
};

const config: ServicePageConfig = {
  eyebrow: "STRATEGISE",
  headline: "Choose a clear direction",
  highlight: "and know what comes next.",
  intro: "When there are too many possible directions, a clear plan helps. We work with you to understand the market, choose who to focus on, sharpen your offer and decide what to do first.",
  note: "Strategy engagements are fixed-scope projects. Any primary research, paid data, media, production or third-party costs required beyond the agreed scope are proposed separately. Final scope, review rounds and timeline are confirmed before kickoff.",
  featuresHeading: "Make the important choices with confidence.",
  featuresIntro: "A strategy is only useful if your team can act on it. We'll turn what we learn about your customers and market into priorities, choices and a plan you can put to work.",
  features: [
    { title: "Positioning and proposition", description: "Clarify who you serve, the value you offer and why customers should choose you.", icon: Target },
    { title: "Audience and market focus", description: "Prioritise segments, understand alternatives and identify the strongest opportunities.", icon: Compass },
    { title: "Go-to-market planning", description: "Choose channels, sequencing, launch activity and the resources required.", icon: Route },
    { title: "Growth priorities and measures", description: "Set a focused roadmap with practical KPIs, experiments and review points.", icon: ChartNoAxesCombined },
  ],
  offersHeading: "Choose the strategy engagement you need.",
  offersIntro: "You might need to get your growth efforts organised, or plan a launch from the ground up. We'll scope the work around the decision you're facing.",
  offers: [
    {
      serviceSlug: "growth-strategy", packageSlug: "growth-strategy-sprint",
      name: "Growth Strategy Sprint", type: "One-off engagement", price: "₦250,000", timeline: "10 working days",
      description: "For teams that know they need to grow but want a clearer view of who to reach, what to say and where to focus.",
      deliverables: ["Audience segments and ideal customer profile", "Positioning and value proposition", "Messaging and channel recommendations", "90-day growth roadmap and priorities", "KPIs and measurement framework"],
    },
    {
      serviceSlug: "go-to-market", packageSlug: "go-to-market-strategy",
      name: "Go-to-Market Strategy", type: "One-off engagement", price: "₦450,000", timeline: "15–20 working days",
      description: "For a new product, a new market or a launch that needs more than a last-minute campaign.",
      deliverables: ["Market and competitor analysis", "Audience, positioning and launch messaging", "Channel mix and launch sequence", "Campaign plan, budget and activity roadmap", "Measurement framework and launch priorities"],
    },
  ],
  process: [
    { title: "Understand the context", description: "First, we'll understand the business, what you know about your customers and the limits we're working within." },
    { title: "Make the strategic choices", description: "We'll make the key choices together: who to focus on, how to position the offer and which channels deserve attention." },
    { title: "Turn the plan into work", description: "You'll leave with a practical roadmap, ways to measure progress and clear next steps. If you need help putting the plan into action, we'll discuss that too." },
  ],
  related: [
    { title: "Idea validation", description: "Test assumptions before locking in the strategy.", href: "/services/validate" },
    { title: "Marketing & growth", description: "Execute campaigns and build momentum.", href: "/services/marketing" },
  ],
  ctaTitle: "Move from scattered ideas", ctaHighlight: "to a focused plan.",
  ctaText: "Tell us what decision you're trying to make and what a good outcome would look like. We'll help you work out the right place to start.",
  ctaLabel: "Discuss strategy",
};
export default function StrategyPage() { return <ServiceLandingPage config={config} publicPath="/services/strategy" />; }
