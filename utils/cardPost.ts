import type { Post } from "~/interfaces";
import type { BlogPost } from "./posts";
import type { HomepagePostEdge } from "./homepage";

/** Shape expected by <BlogCard />. */
export const toCardPost = (post: BlogPost, defaultMinRead: number): Post => ({
  fileName: post.slug,
  fileRelativePath: post.slug,
  data: {
    markdownBody: "",
    frontmatter: {
      author: post.author?.name || "",
      avatar: post.author?.avatar || "",
      date: post.date,
      description: post.description,
      minRead: post.minRead || defaultMinRead,
      tags: post.tags,
      title: post.title,
    },
  },
});

/** Shape expected by the homepage helpers in `utils/homepage`. */
export const toHomepageEdge = (post: BlogPost): HomepagePostEdge => ({
  node: {
    draft: post.draft,
    homepageFeatured: post.homepageFeatured,
    date: post.date,
    title: post.title,
    description: post.description,
    tags: post.tags,
    minRead: post.minRead,
    author: post.author,
    _sys: { filename: post.slug },
  },
});
