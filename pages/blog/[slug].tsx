import { GetStaticPaths, GetStaticProps } from "next";
import { useRouter } from "next/router";

import Layout from "~/components/layout/Layout";
import { BreadCrumb } from "~/components/BreadCrumb";
import { STYLES } from "~/components/Markdown";
import { PostBody } from "~/components/PostBody";
import { BlogHeader } from "~/components/blog";
import { Comments } from "~/components/Cmments";
import BlogCard from "~/components/BlogCard";
import { Author } from "~/components/AuthorDetail";
import {
  getAllSlugs,
  getPost,
  getVisiblePosts,
  isPublished,
  showDrafts,
} from "~/utils/posts";
import type { BlogPostWithBody } from "~/utils/posts";
import { toCardPost } from "~/utils/cardPost";

interface PageProps {
  post: BlogPostWithBody;
}

const BlogPage = ({ post }: PageProps) => {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading</div>;
  }
  return (
    <Layout title={post.title} preview={false} description={post.description}>
      <BreadCrumb
        links={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      />
      <Author author={post.author} post={post} />
      <div className="relative pb-16 overflow-hidden">
        <BlogHeader />
        <div className="relative px-4 sm:px-6 lg:px-8">
          <div className={STYLES}>
            <PostBody source={post.body} />
            <Comments />
          </div>
          <div className="text-center">
            <h2 className="text-3xl leading-9 tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-4xl sm:leading-10">
              Read more
            </h2>
          </div>
          <div className="mt-12 grid gap-5 max-w-lg mx-auto lg:grid-cols-3 lg:max-w-none">
            {post.featurePosts.map((featured) => (
              <BlogCard key={featured.slug} post={toCardPost(featured, 2)} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps<PageProps> = async ({ params }) => {
  const slug = params?.slug as string;
  if (!getAllSlugs().includes(slug)) {
    return { notFound: true };
  }
  const post = getPost(slug);
  if (!showDrafts() && !isPublished(post)) {
    // drafts stay hidden; scheduled posts are checked again every hour
    return { notFound: true, revalidate: 3600 };
  }
  return { props: { post } };
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: getVisiblePosts().map((post) => ({ params: { slug: post.slug } })),
    // scheduled posts are rendered on demand once their date has passed
    fallback: true,
  };
};

export default BlogPage;
