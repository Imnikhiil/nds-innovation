import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Posts content/blog/<slug>.mdx mein rehti hain. Naya post = naya .mdx file, bas.
const DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string; // SEO meta description
  subtitle: string; // post ke upar dikhne wali intro line + card text
  date: string; // YYYY-MM-DD
  tags: string[];
  image: string;
  imageAlt: string;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string };

function readPost(slug: string): Post | null {
  // slug sirf a-z, 0-9, hyphen — path traversal se bachne ke liye
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;

  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const words = content.trim().split(/\s+/).length;

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    subtitle: String(data.subtitle ?? data.description ?? ""),
    date: String(data.date ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    image: String(data.image ?? "/images/og-share.png"),
    imageAlt: String(data.imageAlt ?? data.title ?? ""),
    readingMinutes: Math.max(1, Math.ceil(words / 200)),
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readPost(f.replace(/\.mdx$/, "")))
    .filter((p): p is Post => p !== null)
    .map((post) => {
      const meta: PostMeta & { content?: string } = { ...post };
      delete meta.content;
      return meta as PostMeta;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | null {
  return readPost(slug);
}

// Same tag wale pehle, phir baaki nayi posts
export function getRelated(slug: string, tags: string[], count = 3): PostMeta[] {
  const others = getAllPosts().filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.tags.some((t) => tags.includes(t)));
  const rest = others.filter((p) => !same.includes(p));
  return [...same, ...rest].slice(0, count);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}