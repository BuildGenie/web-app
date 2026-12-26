import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPublicBlogPosts, publicBlogImageUrl } from "@/lib/public-api";

export const metadata = {
  title: "Blog",
  description: "Practical advice for founders building products, reaching customers and growing a business.",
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
        <p>Straightforward advice for the decisions that come with building a product, finding customers and running a business.</p>
      </div>
    </section>
    <section className="blog-list section-pad">
      <div className="container">
        <h2>Latest articles</h2>
        {posts.length ? <div className="blog-grid">{posts.map(post => <article className="blog-card" key={post.slug}>
          {post.coverImageId && <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true"><Image className="blog-card-cover" src={publicBlogImageUrl(post.coverImageId)} alt="" width={800} height={450} sizes="(max-width: 720px) 100vw, (max-width: 900px) 50vw, 33vw" unoptimized /></Link>}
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
