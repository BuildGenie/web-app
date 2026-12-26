import { MessageCircle, ClipboardList, ShieldCheck, Workflow } from "lucide-react";
import { ServiceLandingPage, type ServicePageConfig } from "@/components/service-landing-page";

export const metadata = {
  title: "Customer Support Services | BuildGenie Labs",
  description: "Build reliable customer support operations, help content and feedback loops with BuildGenie Labs.",
  alternates: { canonical: "/services/support" },
  openGraph: {
    type: "website",
    title: "Customer Support Services | BuildGenie Labs",
    description: "Build dependable customer support operations, help content, workflows and customer feedback loops.",
    url: "/services/support",
  },
};

const config: ServicePageConfig = {
  eyebrow: "CUSTOMER SUPPORT",
  headline: "Keep customers supported",
  highlight: "as your product grows.",
  intro: "Getting a customer is only part of the job. They also need useful answers when they have a question or something goes wrong. We help startups set up and run support that looks after customers and shows the team where the product or process needs attention.",
  note: "Final pricing depends on channels, agreed coverage hours, ticket volume, response expectations, complexity and escalation requirements. 24/7 coverage, specialist technical support and additional languages are not included unless explicitly scoped.",
  featuresHeading: "Reliable customer support.",
  featuresIntro: "Customers shouldn't have to guess where to go for help, and your team shouldn't have to start from scratch with every enquiry. We'll help put clear channels, responses and escalation steps in place.",
  features: [
    { title: "Support workflows", description: "Set up channels, queues, ownership, escalation paths and response expectations.", icon: Workflow },
    { title: "Customer conversations", description: "Handle enquiries and recurring issues through the agreed channels and coverage window.", icon: MessageCircle },
    { title: "Help content and FAQs", description: "Create clear answers, response templates and knowledge resources for common questions.", icon: ClipboardList },
    { title: "Quality and escalation", description: "Track patterns, identify unresolved issues and route product or account risks to the right owner.", icon: ShieldCheck },
  ],
  offersHeading: "Start with a reliable setup or add ongoing capacity.",
  offersIntro: "Start with the playbook and FAQs, or bring us in to handle support on an ongoing basis. We'll agree the channels, coverage and expected volume before work begins.",
  offers: [
    {
      serviceSlug: "customer-support", packageSlug: "support-playbook-faq",
      name: "Support Playbook & FAQ Setup", type: "One-off engagement", price: "₦150,000", timeline: "Scoped project",
      description: "Establish the foundations for a consistent customer support experience.",
      deliverables: ["Support channel and workflow recommendations", "Response guidelines and escalation paths", "FAQ and response-template starter set", "Issue categorisation and handover process"],
    },
    {
      serviceSlug: "customer-support", packageSlug: "ongoing-support",
      name: "Ongoing Customer Support", type: "Monthly service", price: "From ₦180,000 / month", timeline: "Monthly",
      description: "Add customer support capacity under an agreed coverage and service scope.",
      deliverables: ["Support handling across agreed channels", "Defined operating hours and response expectations", "Escalation of product and account issues", "Recurring issue and customer feedback summary"],
    },
  ],
  process: [
    { title: "Understand your customers", description: "We'll look at your product, the questions customers ask, where they contact you and how much support they need." },
    { title: "Agree the operating model", description: "We'll agree when support is available, how quickly customers can expect a reply and what happens when an issue needs to be escalated." },
    { title: "Support and improve", description: "We'll handle customer conversations and let you know when the same problem keeps coming up, so your team can do something about it." },
  ],
  related: [
    { title: "Marketing & growth", description: "Connect customer feedback to acquisition and retention.", href: "/services/marketing" },
    { title: "Specialist services", description: "Explore other focused execution capabilities.", href: "/services/specialist" },
  ],
  ctaTitle: "Make every customer", ctaHighlight: "feel looked after.",
  ctaText: "Tell us where your customers ask for help, how many enquiries you receive and what kind of experience you'd like them to have.",
  ctaLabel: "Discuss customer support",
};
export default function SupportPage() { return <ServiceLandingPage config={config} publicPath="/services/support" />; }
