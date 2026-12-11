import Link from "next/link";
import { Post } from "../interfaces";
import { formatPostDate } from "~/utils/homepage";

interface Props {
  post: Post;
}

export const FeaturedPost: React.FC<Props> = ({ post }) => {
  const { title, description, tags, minRead, date } = post.data.frontmatter;
  const dateLabel = formatPostDate(date);
  const href = `/blog/${post.fileName}`;

  return (
    <article className="nb-card relative overflow-hidden p-7 text-nb-ink sm:p-10">
      <div className="flex flex-col gap-4">
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="nb-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        <h3 className="text-2xl sm:text-4xl">
          <Link
            href={href}
            className="nb-focus decoration-nb-blue decoration-[4px] underline-offset-4 hover:underline"
          >
            {title}
          </Link>
        </h3>
        {description && (
          <p className="text-lg leading-relaxed text-nb-muted line-clamp-3">
            {description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-nb-muted">
          {dateLabel && (
            <time dateTime={date}>{dateLabel}</time>
          )}
          {dateLabel && <span aria-hidden="true">·</span>}
          <span>{minRead} min read</span>
        </div>
        <div className="mt-2">
          <Link
            href={href}
            className="nb-btn"
          >
            Read article
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
};
