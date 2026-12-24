import Link from "next/link";
import { LegalLinks } from "@/components/legal-links";
import { advisorLink } from "@/components/advisor-link";

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>;
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-light" href="/">
            <BrandMark />
            <span className="brand-name">BuildGenie <span>Labs</span></span>
          </Link>
          <p>Build with clarity.<br />Grow with intent.</p>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <Link href="/services">Services</Link>
            <Link href="/work">Client work</Link>
            <Link href="/ventures">Ventures</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/#approach">Our approach</Link>
          </div>
          <div>
            <span>CONNECT</span>
            <Link href="/contact">Contact</Link>
            <Link href={advisorLink("Start a project")}>Start a project</Link>
            <a href="mailto:hello@buildgenielabs.com">hello@buildgenielabs.com</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} BuildGenie Labs. All rights reserved.</span>
        <LegalLinks />
      </div>
    </footer>
  );
}
