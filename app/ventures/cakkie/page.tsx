import type { Metadata } from "next";
import { VentureDetailPage, type VentureDetail } from "@/components/venture-detail-page";

export const metadata: Metadata = {
  title: "Cakkie | A Social Platform for Cake Enthusiasts",
  description: "Meet Cakkie, a social platform we're building for people who love cakes and the people who make them.",
  alternates: { canonical: "/ventures/cakkie" },
  openGraph: {
    type: "website",
    title: "Cakkie | A BuildGenie Venture",
    description: "A social platform bringing cake enthusiasts and creators together.",
    url: "/ventures/cakkie",
  },
};

const venture: VentureDetail = {
  number: "02",
  category: "FOOD & COMMUNITY",
  name: "Cakkie",
  headline: "A little more icing. A lot more community.",
  summary: "Cakkie is a social platform for Nigeria's cake community: cake lovers, bakers and creators who want to discover, share and connect.",
  thesisTitle: "A shared love of cake can bring a whole community together.",
  thesis: [
    "A cake can mark a birthday, a wedding, a small win or an ordinary day someone wants to make special. And behind every one is someone's skill, patience and imagination. We think that deserves a community of its own.",
    "We're building Cakkie around that idea. Instead of asking cake lovers and makers to squeeze their interests into a general social network, we want to give them a place where cake is the reason to connect.",
    "We want people to find inspiration, discover talented creators and meet others who get just as excited about cake as they do."
  ],
  focusTitle: "A home for discovery, creativity and connection.",
  focusIntro: "At its heart, Cakkie is about bringing the people who enjoy cake closer to the people who make it.",
  focusAreas: [
    { title: "Discover inspiration", description: "Explore the creativity, styles and ideas that make cake culture endlessly varied." },
    { title: "Celebrate the craft", description: "Give cake makers and enthusiasts a place where the detail, imagination and effort behind the work can be appreciated." },
    { title: "Share what you love", description: "Make it natural for people to share cake moments, inspiration and the creations that mean something to them." },
    { title: "Find your people", description: "Connect cake lovers, bakers and creators through a shared interest and a more focused community." }
  ],
  audienceTitle: "For everyone who has a soft spot for cake.",
  audiences: [
    { title: "Cake enthusiasts", description: "People who enjoy discovering new cakes, following cake culture and sharing the things they love." },
    { title: "Bakers and cake artists", description: "Creators who put skill and imagination into their work and want to connect with an audience that appreciates it." },
    { title: "Cake communities", description: "People who want to find others with the same interest, exchange inspiration and celebrate creativity together." }
  ],
  closingLine: "We're building Cakkie for a community that already has plenty to share.",
  visual: "cakkie"
};

export default function CakkieVenturePage() {
  return <VentureDetailPage venture={venture} />;
}
