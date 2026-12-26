import type { Metadata } from "next";
import { VentureDetailPage, type VentureDetail } from "@/components/venture-detail-page";

export const metadata: Metadata = {
  title: "Maigie | An Intelligent Learning Environment",
  description: "Meet Maigie, an intelligent learning environment we're building to help learners carry context from one question or study session to the next.",
  alternates: { canonical: "/ventures/maigie" },
  openGraph: {
    type: "website",
    title: "Maigie | A BuildGenie Venture",
    description: "Learning should happen, not be managed. Meet Maigie, an intelligent learning environment.",
    url: "/ventures/maigie",
  },
};

const venture: VentureDetail = {
  number: "01",
  category: "LEARNING TECHNOLOGY",
  name: "Maigie",
  headline: "Learning should happen, not be managed.",
  summary: "Maigie is an intelligent learning environment. It helps learners keep the thread as they move between asking questions, preparing, practising and reflecting.",
  thesisTitle: "Learning is a continuous experience. The tools around it should understand that.",
  thesis: [
    "Learning doesn't happen in one neat session. A learner might ask a question, read around a topic, practise, get stuck and come back to it later. The useful context is spread across all of those moments.",
    "That's the problem we're working on with Maigie. Rather than making every interaction feel like starting over, we want the environment to carry useful context forward, so learners can spend less time organising their learning and more time learning.",
    "Maigie brings individual learning and shared learning into the same environment. The idea behind it is simple: learning should happen, not be managed."
  ],
  focusTitle: "Keep the important context connected.",
  focusIntro: "We're bringing the parts of learning that often live in separate tools into one connected environment.",
  focusAreas: [
    { title: "Learn with context", description: "Carry the thread of a learning journey across questions and sessions, so each interaction can build on what came before." },
    { title: "Ask and understand", description: "Use an intelligent learning companion to explore ideas, ask follow-up questions and work towards clearer understanding." },
    { title: "Prepare and practise", description: "Bring preparation, revision and practice into the same broader learning journey rather than treating them as separate tasks." },
    { title: "Learn together", description: "Give educators and learners shared environments through Learning Spaces and Classrooms, while keeping individual learning in view." }
  ],
  audienceTitle: "Designed around learners and the people who help them learn.",
  audiences: [
    { title: "Independent learners", description: "People who want a more connected way to explore subjects, ask questions and make progress at their own pace." },
    { title: "Educators", description: "Teachers and facilitators looking for an environment that supports guided learning and clear interaction with learners." },
    { title: "Learning communities", description: "Groups that want shared spaces for learning while preserving the context of each learner's journey." }
  ],
  closingLine: "We're building Maigie to make learning feel more connected.",
  visual: "maigie",
  externalUrl: "https://maigie.com",
  externalLabel: "Visit Maigie"
};

export default function MaigieVenturePage() {
  return <VentureDetailPage venture={venture} />;
}
