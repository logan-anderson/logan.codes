import { Slide } from "react-awesome-reveal";

import Layout from "~/components/layout/Layout";
import BlogCard from "~/components/BlogCard";
import { Tag } from "../../interfaces";
import Button from "~/components/Buttons/ToggleButton";
import { useEffect, useState } from "react";
import { BreadCrumb } from "~/components/BreadCrumb";
import { getVisiblePosts, sortByDateDesc } from "~/utils/posts";
import type { BlogPost } from "~/utils/posts";
import { toCardPost } from "~/utils/cardPost";
import { useRouter } from "next/router";
import { SectionHeading } from "~/components/SectionHeading";

const Tags = ({
  tags,
  setTags,
}: {
  tags: Tag[];
  setTags: React.Dispatch<React.SetStateAction<Tag[]>>;
}) => {
  const result = [];
  const map = new Map();
  for (const item of tags) {
    if (!map.has(item.name)) {
      map.set(item.name, true); // set any value to Map
      result.push(item);
    }
  }
  return (
    <>
      <h2 className="mt-2 text-center font-hand text-2xl">Filter by tags:</h2>
      <div className="tags mt-2 mb-10 flex flex-wrap justify-center">
        {result?.map((tag: Tag) => {
          return (
            <span key={tag.name}>
              <Button
                clickAction={(e) => {
                  const newTags = tags.map((tag) => {
                    // @ts-ignore
                    if (tag.name === e.target.innerHTML) {
                      return {
                        name: tag.name,
                        selected: !tag.selected,
                      };
                    } else {
                      return tag;
                    }
                  });
                  setTags(newTags);
                }}
                active={tag.selected}
              >
                {tag.name}
              </Button>
            </span>
          );
        })}
      </div>
    </>
  );
};

const BlogList = ({ posts }: { posts: BlogPost[] }) => {
  let alltags: Tag[] = [];
  let tagMap = new Map();
  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      if (tag && !tagMap.has(tag)) {
        alltags.push({
          name: tag,
          selected: false,
        });
      }
      tagMap.set(tag, true);
    });
  });
  let [stateTags, setStateTags] = useState<Tag[]>(alltags);

  const router = useRouter();
  useEffect(() => {
    if (typeof router.query?.tags === "string") {
      const tags = router.query?.tags
        .split(",")
        .map((tag) => tag.trim().toLocaleLowerCase());

      setStateTags((prev) => {
        return prev.map((tag) => {
          if (tags?.includes(tag.name.toLocaleLowerCase())) {
            return {
              name: tag.name,
              selected: true,
            };
          } else {
            return {
              name: tag.name,
              selected: false,
            };
          }
        });
      });
    }
  }, [router.query?.tags]);

  return (
    <Layout title="Blog" preview={false}>
      <div className="max-w-prose mx-auto pt-8">
        <SectionHeading as="h1" color="var(--nb-blue)" tilt="rotate-1">
          Blog
        </SectionHeading>
        <BreadCrumb links={[{ label: "Blog", href: "/blog" }]} />
        <Tags tags={stateTags} setTags={setStateTags} />
        {/* @ts-ignore */}
        <Slide direction="up" cascade duration={700} damping={0.1} triggerOnce>
          {posts
            .filter((post) => {
              const selectedTags: string[] = stateTags
                .filter((t) => t.selected)
                .map((el) => el.name);
              // if nothing is selected return everything
              if (selectedTags.length === 0) {
                return true;
              }
              return selectedTags.every((currentTag: string) => {
                return post.tags.includes(currentTag);
              });
            })
            .map((post) => (
              <div key={post.slug} className="mb-8">
                <BlogCard post={toCardPost(post, 3)} />
              </div>
            ))}
        </Slide>
      </div>
    </Layout>
  );
};

export const getStaticProps = async () => {
  return {
    // picks up scheduled posts once their date has passed
    revalidate: 3600,
    props: {
      // newest first
      posts: sortByDateDesc(getVisiblePosts()),
    },
  };
};
export default BlogList;
