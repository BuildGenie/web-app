import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPublicBlogArticle, publicBlogImageUrl, resolveBlogImageUrl } from "@/lib/public-api";

type Props = { params: Promise<{ slug: string }> };
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicBlogArticle(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.publishedAt, modifiedTime: post.updatedAt, url: `/blog/${post.slug}`, ...(post.coverImageId ? { images: [{ url: publicBlogImageUrl(post.coverImageId), alt: post.coverImageAlt ?? "" }] } : {}) },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = await getPublicBlogArticle(slug);
  if (!post) notFound();
  return <main>
    <SiteHeader />
    <article className="blog-article">
      <header className="container blog-article-header">
        <Link className="blog-back" href="/blog"><ArrowLeft size={16} /> All articles</Link>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
        <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
      </header>
      {post.coverImageId && <div className="container blog-article-cover"><Image src={publicBlogImageUrl(post.coverImageId)} alt={post.coverImageAlt ?? ""} width={1200} height={675} sizes="(max-width: 880px) 100vw, 880px" unoptimized /></div>}
      <div className="container blog-article-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]} urlTransform={url => defaultUrlTransform(resolveBlogImageUrl(url))}>{post.body}</ReactMarkdown>
      </div>
    </article>
    <SiteFooter />
  </main>;
}
