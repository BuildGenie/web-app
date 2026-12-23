import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectAdvisor } from "./project-advisor";

export const metadata = {
  title: "Project Advisor | BuildGenie Labs",
  description:
    "Think through your next business move with BuildGenie. Explore practical recommendations, relevant services and transparent guide pricing before deciding what to do next.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: "Project Advisor | BuildGenie Labs",
    description: "Think through your next business move with BuildGenie. Explore practical recommendations, real services and transparent guide pricing.",
    url: "/contact",
  },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; selection?: string | string[] }> }) {
  const params = await searchParams;
  const service = typeof params.service === "string" ? params.service.trim().slice(0, 100) : "";
  const selection = typeof params.selection === "string" ? params.selection.trim().slice(0, 100) : "";
  return (
    <main>
      <SiteHeader />
      <ProjectAdvisor key={`${service}:${selection}`} initialService={service} initialSelection={service ? selection : ""} />
      <SiteFooter />
    </main>
  );
}
