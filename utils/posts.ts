// Build-time helpers for reading blog content straight from the markdown files
// in `content/`. Only import this from getStaticProps / getStaticPaths: it uses
// `fs`, so it never ends up in the client bundle.
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type Author = {
  name: string;
  avatar: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  description: string;
  minRead: number | null;
  tags: string[];
  draft: boolean;
  homepageFeatured: boolean;
  author: Author | null;
};

export type BlogPostWithBody = BlogPost & {
  body: string;
  featurePosts: BlogPost[];
};

/** Drafts (and scheduled posts) are shown when NEXT_PUBLIC_SHOW_DRAFTS is set. */
export const showDrafts = () =>
  Boolean(process.env.NEXT_PUBLIC_SHOW_DRAFTS || "");

const toString = (value: unknown) =>
  value instanceof Date ? value.toISOString() : String(value ?? "");

// references in frontmatter look like `content/authors/logan_anderson.md`
const readReference = (relativePath: string) =>
  matter(fs.readFileSync(path.join(process.cwd(), relativePath), "utf8"));

const getAuthor = (ref: unknown): Author | null => {
  if (typeof ref !== "string" || !ref) return null;
  const { data } = readReference(ref);
  return { name: data.name || "", avatar: data.avatar || "" };
};

const readPost = (slug: string) => {
  const file = matter(
    fs.readFileSync(path.join(BLOG_DIR, `${slug}.md`), "utf8")
  );
  const data = file.data;
  const post: BlogPost = {
    slug,
    title: data.title || "",
    date: toString(data.date),
    description: data.description || "",
    minRead:
      data.minRead === undefined || data.minRead === null
        ? null
        : Number(data.minRead),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: Boolean(data.draft),
    homepageFeatured: Boolean(data.homepageFeatured),
    author: getAuthor(data.author),
  };
  return { post, body: file.content, data };
};

export const getAllSlugs = (): string[] =>
  fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""))
    .sort();

/** Every post, drafts and scheduled posts included, ordered by filename. */
export const getAllPosts = (): BlogPost[] =>
  getAllSlugs().map((slug) => readPost(slug).post);

/** A post is live once it is not a draft and its date has passed. */
export const isPublished = (post: BlogPost, now = new Date()) =>
  !post.draft && new Date(post.date).getTime() < now.getTime();

/** Live posts, plus drafts and scheduled posts when drafts are enabled. */
export const getVisiblePosts = (): BlogPost[] =>
  getAllPosts().filter((post) => showDrafts() || isPublished(post));

export const getPost = (slug: string): BlogPostWithBody => {
  const { post, body, data } = readPost(slug);
  const featurePosts: BlogPost[] = (
    Array.isArray(data.featurePosts) ? data.featurePosts : []
  )
    .map((item: { post?: string }) => item?.post)
    .filter((ref: unknown): ref is string => typeof ref === "string")
    .map((ref: string) => readPost(path.basename(ref, ".md")).post);
  return { ...post, body, featurePosts };
};

export const sortByDateDesc = <T extends { date: string }>(posts: T[]) =>
  [...posts].sort(
    (x, y) => new Date(y.date).getTime() - new Date(x.date).getTime()
  );
