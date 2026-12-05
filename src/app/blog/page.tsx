import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import { getAllPosts } from "@/lib/blog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `Web development tips, freelancing insights and tech guides for businesses and students in India — by ${SITE.name}.`,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHero
        label="Blog"
        title={
          <>
            Tips, Guides &amp; <span className="gradient-text">Insights</span>
          </>
        }
        subtitle="Web development, SEO, freelancing aur student career — simple language mein."
      />
      <section className="section-y">
        <Container>
          {posts.length === 0 ? (
            <p className="text-center text-fg-dim">Posts jaldi aa rahi hain.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 0.07} className="h-full">
                  <PostCard post={p} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}