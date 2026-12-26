import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Our Ventures | BuildGenie Labs",
  description: "Meet Maigie and Cakkie, two ventures we're building at BuildGenie Labs.",
  alternates: { canonical: "/ventures" },
  openGraph: {
    type: "website",
    title: "Our Ventures | BuildGenie Labs",
    description: "Meet the ventures we're building and learning from at BuildGenie Labs.",
    url: "/ventures",
  },
};

export default function VenturesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="ventures-index-hero">
        <div className="container">
          <h1>We don&apos;t just help<br /><span>others build.</span></h1>
          <p>We&apos;re building our own products alongside our client work. That keeps us close to the questions every builder faces: what do people need, what should we make, and how do we earn the right to keep improving it?</p>
          <div className="ventures-index-meta"><span>OUR PRODUCT VENTURES</span><span>THINK · BUILD · LEARN</span></div>
        </div>
      </section>

      <section className="ventures-index-list section-pad">
        <div className="container">
          <div className="ventures-index-heading">
            <div><h2>Different problems.<br /><span>One builder&apos;s mindset.</span></h2></div>
            <p>Maigie and Cakkie solve very different problems. Here&apos;s a little about each one and what we&apos;re working towards.</p>
          </div>
          <div className="ventures-index-grid">
            <Link href="/ventures/maigie" className="ventures-index-card">
              <div className="ventures-index-art maigie-index-art">
                <Image className="maigie-logo" src="/maigie-logo.png" alt="Maigie" width={480} height={198} />
              </div>
              <div className="ventures-index-card-copy">
                <div className="ventures-index-card-meta"><span>01 / LEARNING TECHNOLOGY</span><span>PRODUCT VENTURE</span></div>
                <h3>Maigie <ArrowUpRight size={20} /></h3>
                <p>An intelligent learning environment that carries context across learning, questions, preparation, practice and reflection.</p>
                <span className="ventures-index-card-cta">Explore Maigie <ArrowUpRight size={15} /></span>
              </div>
            </Link>
            <Link href="/ventures/cakkie" className="ventures-index-card">
              <div className="ventures-index-art cakkie-index-art">
                <Image className="cakkie-logo" src="/cakkie-logo.svg" alt="Cakkie" width={300} height={150} />
              </div>
              <div className="ventures-index-card-copy">
                <div className="ventures-index-card-meta"><span>02 / FOOD & COMMUNITY</span><span>PRODUCT VENTURE</span></div>
                <h3>Cakkie <ArrowUpRight size={20} /></h3>
                <p>A social platform for cake enthusiasts, bringing people who love cakes, create them and share their craft closer together.</p>
                <span className="ventures-index-card-cta">Explore Cakkie <ArrowUpRight size={15} /></span>
              </div>
            </Link>
          </div>
          <div className="ventures-index-note"><Layers3 size={18} /><p>These are BuildGenie-led ventures. They are separate from commissioned client engagements and case studies.</p></div>
        </div>
      </section>

      <section className="ventures-index-cta section-pad">
        <div className="container">
          <h2>Have something in mind?<br /><span>Let&apos;s figure out what it needs.</span></h2>
          <p>Tell us what you&apos;re thinking about. We can help you test whether the idea has legs, work out what to build and plan how to reach the people it is for.</p>
          <Link className="button button-orange" href="/contact">Talk to BuildGenie <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
