import { Search, UsersRound, MessageSquareText, Lightbulb } from "lucide-react";
import { ServiceLandingPage, type ServicePageConfig } from "@/components/service-landing-page";

export const metadata = {
  title: "Idea Validation | BuildGenie Labs",
  description: "Test your problem, audience and proposition with a focused validation sprint from BuildGenie Labs.",
  alternates: { canonical: "/services/validate" },
  openGraph: {
    type: "website",
    title: "Idea Validation | BuildGenie Labs",
    description: "Test your problem, audience and proposition with a focused validation sprint from BuildGenie Labs.",
    url: "/services/validate",
  },
};

const config: ServicePageConfig = {
  eyebrow: "VALIDATE",
  headline: "Test the opportunity",
  highlight: "before you scale it.",
  intro: "Before you spend more time or money building, let's find out whether people actually need what you're proposing. We'll help you speak to the right people, test the idea and see what the evidence says.",
  note: "The participant cohort is a planning ceiling, not a guaranteed number of activated users. Recruitment depends on audience availability and product readiness. Advertising spend, incentives and third-party research costs are separate and approved before work begins.",
  featuresHeading: "Learn what deserves your next commitment.",
  featuresIntro: "The point isn't to prove the idea is brilliant. It's to find out what holds up, what doesn't and what you should do before investing further.",
  features: [
    { title: "Problem discovery", description: "Clarify the problem, the people experiencing it and how they currently solve it.", icon: Search },
    { title: "Audience understanding", description: "Identify likely early adopters, their context, motivations and barriers.", icon: UsersRound },
    { title: "Proposition testing", description: "Test value propositions, messages and solution concepts with relevant people.", icon: MessageSquareText },
    { title: "Evidence and direction", description: "Bring findings together into clear assumptions, risks and recommended next steps.", icon: Lightbulb },
  ],
  offersHeading: "A focused sprint with a defined outcome.",
  offersIntro: "A short, focused project for founders who want to test an idea before committing to a full product build or marketing budget.",
  offers: [{
    serviceSlug: "validate-sprint", packageSlug: "validate-sprint",
    name: "Validate Sprint", type: "One-off engagement", price: "₦250,000", timeline: "10–15 working days",
    description: "We'll identify the biggest unanswered questions, speak to relevant people and bring the findings together so you can make a better-informed decision.",
    deliverables: ["Target user and assumption map", "Competitor and alternative landscape", "Problem, proposition and message testing", "Targeted outreach to up to 25 qualified product-trial participants", "Feedback synthesis and validation report", "Recommended next steps and decision points"],
  }],
  process: [
    { title: "Define what must be true", description: "Choose who we need to hear from, what we need to learn and what would change your mind." },
    { title: "Run the validation work", description: "We'll do the research, reach out to potential users and test the message or product experience." },
    { title: "Make the next decision", description: "We'll walk through what we found, what's still unclear and the most useful next move." },
  ],
  related: [
    { title: "Strategy & go-to-market", description: "Turn validated insight into a focused plan.", href: "/services/strategy" },
    { title: "Marketing & growth", description: "Put the proposition in front of customers.", href: "/services/marketing" },
  ],
  ctaTitle: "Get evidence before", ctaHighlight: "you make the bigger bet.",
  ctaText: "Tell us about the idea, who you think needs it and the decision you're trying to make.",
  ctaLabel: "Plan a validation sprint",
};
export default function ValidatePage() { return <ServiceLandingPage config={config} publicPath="/services/validate" />; }
