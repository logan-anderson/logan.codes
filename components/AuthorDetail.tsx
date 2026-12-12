import Link from "next/link";
import React from "react";
import type { Author as AuthorType, BlogPost } from "~/utils/posts";

export const Author: React.FC<{
  author: AuthorType | null;
  post: BlogPost;
}> = ({ author, post }) => {
  return (
    <div className="flex justify-center">
      <div className="my-3 flex items-center">
        <div className="flex-shrink-0">
          <a href="/">
            <img
              className="h-12 w-12 rounded-full border-[3px] border-black bg-nb-yellow"
              // src="/img/IMG_1106.jpeg"
              // src="/img/IMG_0882_E.jpg"
              width="40px"
              height="40px"
              src={author?.avatar || ""}
              alt="A picture of logan anderson"
            />
          </a>
        </div>
        <div className="ml-3">
          <p className="!my-0 text-base leading-5 font-bold">
            <Link href="/about" className="nb-link">
              {/* TODO: about about me page and have this link to it */}
              {author?.name || "Logan Anderson"}
            </Link>
          </p>
          <div className="mt-2 flex text-sm font-medium leading-5 text-nb-muted">
            <time dateTime={post?.date || new Date().toDateString()}>
              {new Date(post?.date || "").toDateString()}
            </time>
            <span className="mx-1">·</span>
            <span>{post?.minRead || "1"} min read</span>
          </div>
        </div>
      </div>
    </div>
  );
};
