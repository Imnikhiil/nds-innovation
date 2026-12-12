import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Button from "@/components/Button";
import ChecklistCta from "@/components/ChecklistCta";
import Container from "@/components/Container";
import { getHeadings, mdxComponents } from "@/components/mdx";
import PostCard from "@/components/PostCard";
import { formatDate, getAllPosts, getPost, getRelated } from "@/lib/blog";
import { SITE, waLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [SITE.founder],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelated(post.slug, post.tags);
  const url = `${SITE.url}/blog/${post.slug}`;
  const headings = getHeadings(post.content);

  const shareUrl = encodeURIComponent(url);
  const shareText = encodeURIComponent(post.title);
  const shareLinks = [
    { label: "WhatsApp", href: `https://wa.me/?text=${shareText}%20${shareUrl}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
    { label: "X", href: `https://x.com/intent/post?text=${shareText}&url=${shareUrl}` },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      image: `${SITE.url}${post.image}`,
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: SITE.founder },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: `${SITE.url}/images/nds-logo-square.png` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // "<" escape: JSON ke andar </script> se bachne ke liye
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <article className="section-y">
        <Container className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-fg-faint">
            <Link href="/blog" className="hover:text-fg">
              ← Back to Blog
            </Link>
          </nav>

          <header>
            <div className="flex flex-wrap items-center gap-3 text-xs text-fg-faint">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line bg-white/5 px-2.5 py-1 font-semibold uppercase tracking-wider text-fg-dim"
                >
                  {t}
                </span>
              ))}
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>· {post.readingMinutes} min read</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-fg-dim">{post.subtitle}</p>
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] border border-line bg-card">
              <Image
                src={post.image}
                alt={post.imageAlt}
                width={1200}
                height={800}
                sizes="(min-width: 768px) 768px, 100vw"
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </header>

          {headings.length >= 3 ? (
            <nav
              aria-label="Table of contents"
              className="mt-8 rounded-2xl border border-line bg-card p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-fg-faint">
                In this post
              </p>
              <ol className="mt-3 space-y-1.5 text-sm">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-fg-dim transition-colors hover:text-accent">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="mt-10">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6">
            <span className="text-sm text-fg-faint">Share:</span>
            {shareLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line-strong px-3.5 py-1.5 text-xs font-semibold text-fg-dim transition-colors hover:border-accent/50 hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="mt-14">
            <ChecklistCta source={`blog-${slug}`} />
          </div>

          <aside className="mt-8 rounded-3xl border border-line-strong bg-card px-6 py-10 text-center shadow-card">
            <h2 className="font-display text-2xl font-bold">Need a website for your business?</h2>
            <p className="mx-auto mt-3 max-w-md text-fg-dim">
              {SITE.name} builds fast, modern websites starting from ₹7,999. Let&apos;s talk about
              your project.
            </p>
            <div className="mt-6">
              <Button href={waLink("Hi! I read your blog and want to discuss a project.")}>
                Book Free Consultation →
              </Button>
            </div>
          </aside>
        </Container>
      </article>

      {related.length > 0 ? (
        <section className="section-y border-t border-line bg-surface">
          <Container>
            <h2 className="mb-8 text-center font-display text-2xl font-bold">Keep Reading</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}