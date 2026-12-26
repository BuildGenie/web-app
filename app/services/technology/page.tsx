import { Blocks, Code2, Smartphone, BrainCircuit, Workflow, ShieldCheck } from "lucide-react";
import { ServiceLandingPage, type ServicePageConfig } from "@/components/service-landing-page";

export const metadata = {
  title: "Technology & Product Development | BuildGenie Labs",
  description: "Build digital products, web and mobile applications, AI-enabled workflows and reliable technology foundations with BuildGenie Labs.",
  alternates: { canonical: "/services/technology" },
  openGraph: {
    type: "website",
    title: "Technology & Product Development | BuildGenie Labs",
    description: "Build digital products, web and mobile applications, AI-enabled workflows and reliable technology foundations.",
    url: "/services/technology",
  },
};

const config: ServicePageConfig = {
  eyebrow: "TECHNOLOGY & PRODUCTS",
  headline: "Turn good ideas into",
  highlight: "useful digital products.",
  intro: "Have a product idea, an existing platform that needs work or a business process that could run better? We help you work out what to build, then design and engineer the technology to make it real.",
  note: "Technology projects are scoped individually. Fees depend on product complexity, platform, integrations, delivery milestones and team capacity. We begin with a brief and, where needed, a paid discovery phase before proposing a build budget. Third-party licences, cloud infrastructure and external services are separate.",
  featuresHeading: "From product thinking to reliable delivery.",
  featuresIntro: "Good software starts with understanding the problem. We stay close to the product decisions as well as the engineering, so what gets built is useful to customers and practical for the business to maintain.",
  features: [
    { title: "Product discovery and definition", description: "Clarify the user problem, product scope, requirements and release priorities.", icon: Blocks },
    { title: "Web and mobile engineering", description: "Design and build responsive web applications and native or cross-platform mobile experiences.", icon: Smartphone },
    { title: "AI and automation", description: "Apply AI, integrations and workflow automation to practical business problems.", icon: BrainCircuit },
    { title: "Architecture and reliability", description: "Make sound technical decisions around security, performance, scale and maintainability.", icon: ShieldCheck },
    { title: "Systems and integrations", description: "Connect tools, APIs and business systems to reduce manual work and improve flow.", icon: Workflow },
    { title: "Technical advisory", description: "Get experienced input on architecture, engineering processes, team structure and delivery decisions.", icon: Code2 },
  ],
  offersHeading: "Engage around the stage of your product.",
  offersIntro: "Some projects need a short discovery phase. Others are ready for design and development. We'll agree the scope, people, milestones and budget around the work in front of us.",
  offers: [
    {
      serviceSlug: "technology-product-development", packageSlug: "product-discovery",
      name: "Product discovery", type: "Fixed-scope sprint", price: "Custom scope", timeline: "Agreed at kickoff",
      description: "Get clear on the problem, the first version worth building and what it will take to deliver it.",
      deliverables: ["Product goals and user problem definition", "Requirements and feature prioritisation", "User flows and technical considerations", "Milestone plan and delivery estimate"],
    },
    {
      serviceSlug: "technology-product-development", packageSlug: "product-design-engineering",
      name: "Product design & engineering", type: "Project or dedicated capacity", price: "Custom proposal", timeline: "Milestone-based",
      description: "Work with our team to design, build, test and improve your web or mobile product.",
      deliverables: ["UX and interface design", "Web and/or mobile application development", "Backend, APIs and integrations", "Testing, release support and handover"],
    },
    {
      serviceSlug: "technology-product-development", packageSlug: "technical-advisory",
      name: "Technical advisory", type: "Advisory engagement", price: "Scoped to requirement", timeline: "One-off or recurring",
      description: "Get an experienced second opinion on architecture, infrastructure, engineering teams or a difficult delivery decision.",
      deliverables: ["Architecture and codebase reviews", "Technology and infrastructure recommendations", "Engineering workflow and team guidance", "Prioritised technical action plan"],
    },
  ],
  process: [
    { title: "Frame the problem", description: "We'll get to know the people using the product, what the business needs and what the current systems can and can't do." },
    { title: "Shape the solution", description: "We'll agree what to build, how to approach it, who is doing what and what each stage will cost." },
    { title: "Build, test and improve", description: "You'll see progress as the work moves along. We'll test what we build, review it with you and leave you with a clear handover." },
  ],
  related: [
    { title: "Strategy & validation", description: "Validate the opportunity and define what to build.", href: "/services/strategy" },
    { title: "Specialist services", description: "Bring focused skills into a product or launch.", href: "/services/specialist" },
  ],
  ctaTitle: "Build the right thing", ctaHighlight: "and build it well.",
  ctaText: "Tell us what you're building or trying to improve, who it's for and where you need help.",
  ctaLabel: "Discuss a product",
};
export default function TechnologyPage() { return <ServiceLandingPage config={config} publicPath="/services/technology" />; }
