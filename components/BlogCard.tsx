import Link from "next/link";
import { Post } from "../interfaces";
import { formatPostDate } from "~/utils/homepage";

interface Props {
  post: Post;
  small?: boolean;
  /** background fill for the small card; black text is used on every fill */
  accent?: string;
}

const BlogCardNew = ({ post, small = false, accent }: Props) => {
  const { title, description, tags, minRead, date, author, avatar } =
    post.data.frontmatter;
  const dateLabel = formatPostDate(date);

  if (small) {
    return (
      <Link
        href={`/blog/${post.fileName}`}
        className="nb-focus block h-full"
      >
        <div
          className={`nb-card nb-lift flex h-full flex-col p-5 ${
            accent === "var(--nb-red)" ? "nb-round-alt" : ""
          } ${
            accent ? "text-black !shadow-[8px_8px_0_#000] !border-black hover:!shadow-[11px_11px_0_#000]" : "text-nb-ink"
          }`}
          style={accent ? { background: accent } : undefined}
        >
          <h3 className="text-xl leading-snug">{title}</h3>
          {description && (
            <p
              className={`mt-2 text-sm leading-6 line-clamp-2 ${
                accent ? "text-black" : "text-nb-muted"
              }`}
            >
              {description}
            </p>
          )}
          <div className="mt-auto pt-4 flex flex-wrap items-center gap-x-2 text-sm font-bold">
            {dateLabel && <time dateTime={date}>{dateLabel}</time>}
            {dateLabel && <span aria-hidden="true">·</span>}
            <span>{minRead} min read</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.fileName}`} className="nb-focus block h-full">
      <div className="nb-card nb-lift flex h-full flex-col overflow-hidden cursor-pointer">
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div className="flex-1">
            <div>
              <h3 className="text-2xl leading-tight">
                {title}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {tags?.map((tag) => (
                  <span className="nb-tag" key={tag}>
                    {/* TODO: make tag links go to /blog with the tag selected */}
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-3 text-base leading-6 text-nb-muted line-clamp-3">
                {description}
              </div>
            </div>
          </div>
          <div className="mt-6 flex items-center">
            <div className="flex-shrink-0">
              <img
                className="h-10 w-10 rounded-full border-[3px] border-nb-ink"
                width="40px"
                height="40px"
                src={avatar}
                alt="A picture of logan anderson"
              />
            </div>
            <div className="ml-3">
              <p className="text-sm leading-5 font-bold">
                {author}
              </p>
              <div className="flex text-sm leading-5 text-nb-muted">
                {dateLabel && (
                  <time dateTime={date}>{dateLabel}</time>
                )}
                {dateLabel && <span className="mx-1">·</span>}
                <span>{minRead} min read</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogCardNew;
