export type PublicServicePackage = {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  currency: string;
  setupFee: number | string | null;
  recurringPrice: number | string | null;
  billingCadence?: string | null;
  configuration?: Record<string, unknown> | null;
};
export type PublicService = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description?: string | null;
  packages: PublicServicePackage[];
};

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.buildgenielabs.com/api/v1").replace(/\/$/, "");

export type AdvisorMessage = { role: "user" | "assistant"; content: string };

export async function sendAdvisorMessage(messages: AdvisorMessage[], signal: AbortSignal): Promise<string> {
  const response = await fetch(`${API_BASE}/public/advisor/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });
  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);
    const message = typeof body === "object" && body !== null && "message" in body && typeof body.message === "string" ? body.message : "The advisor is unavailable. Please try again.";
    throw new Error(message);
  }
  const body: unknown = await response.json();
  if (typeof body !== "object" || body === null || !("reply" in body) || typeof body.reply !== "string" || !body.reply.trim()) throw new Error("The advisor returned an invalid response.");
  return body.reply;
}

export async function getPublicServices(): Promise<PublicService[]> {
  const response = await fetch(`${API_BASE}/public/services`, { cache: "no-store" });
  if (!response.ok) throw new Error("Could not load BuildGenie services.");
  return response.json() as Promise<PublicService[]>;
}

export type PublicBlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  coverImageId: string | null;
  coverImageAlt: string | null;
  publishedAt: string;
  updatedAt: string;
};
export type PublicBlogArticle = PublicBlogPost & { body: string };

export function publicBlogImageUrl(id: string): string {
  return `${API_BASE}/public/blog/images/${encodeURIComponent(id)}`;
}

export function resolveBlogImageUrl(url: string): string {
  const match = /^\/blog-images\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(url);
  return match?.[1] ? publicBlogImageUrl(match[1]) : url;
}

export async function getPublicBlogPosts(): Promise<PublicBlogPost[]> {
  const response = await fetch(`${API_BASE}/public/blog`, { cache: "no-store" });
  if (!response.ok) throw new Error("Could not load articles.");
  return response.json() as Promise<PublicBlogPost[]>;
}

export async function getPublicBlogArticle(slug: string): Promise<PublicBlogArticle | null> {
  const response = await fetch(`${API_BASE}/public/blog/${encodeURIComponent(slug)}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Could not load this article.");
  return response.json() as Promise<PublicBlogArticle>;
}

export type PublicLeadInput = {
  email: string;
  contactName?: string;
  companyName?: string;
  phone?: string;
  serviceName?: string;
  source?: string;
  notes?: string;
  advisorContext?: string;
  website?: string;
};

export async function submitPublicLead(input: PublicLeadInput) {
  const response = await fetch(`${API_BASE}/public/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => null) as { message?: string } | null;
    throw new Error(message?.message || "We couldn't save your enquiry. Please try again.");
  }
  return response.json() as Promise<{ id: string; companyName: string; contactName?: string | null; email: string; status: string; createdAt: string }>;
}
