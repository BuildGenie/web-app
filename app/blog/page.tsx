import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPublicBlogPosts } from "@/lib/public-api";

export const metadata = {
  title: "Blog",
  description: "Practical guides for founders building digital products, launching and growing their businesses.",
  alternates: { canonical: "/blog" },
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default async function BlogPage() {
  const posts = await getPublicBlogPosts();
  return <main>
    <SiteHeader />
    <section className="blog-hero">
      <div className="container">
        <h1>Practical guides<br /> <span>for founders.</span></h1>
        <p>Make better decisions about building products, launching and growing your business.</p>
      </div>
    </section>
    <section className="blog-list section-pad">
      <div className="container">
        <h2>Latest articles</h2>
        {posts.length ? <div className="blog-grid">{posts.map(post => <article className="blog-card" key={post.slug}>
          <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
          <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
          <p>{post.excerpt}</p>
          <Link className="blog-card-link" href={`/blog/${post.slug}`}>Read article <ArrowUpRight size={16} /></Link>
        </article>)}</div> : <p>Articles will appear here when they are published.</p>}
      </div>
    </section>
    <SiteFooter />
  </main>;
}
