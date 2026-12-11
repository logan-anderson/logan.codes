import { ArrowRightIcon } from "@heroicons/react/24/solid";
import { RESUME_INFO } from "~/data/resume";
import Link from "next/link";

import Layout from "../../components/layout/Layout";
import { SectionHeading } from "~/components/SectionHeading";

const DOT_COLORS = ["var(--nb-yellow)", "var(--nb-red)", "var(--nb-blue)", "var(--nb-green)", "var(--nb-orange)"];

const ALL_HISTORY = [...RESUME_INFO.experience, ...RESUME_INFO.education];

const WorkHistory = () => {
  return (
    <Layout preview={false} title="Work History">
      <div className="max-w-prose mx-auto pt-8">
        <div className="mb-14">
          <SectionHeading as="h1" color="var(--nb-orange)">
            Work History
          </SectionHeading>
        </div>
        <ol className="relative ml-4 border-l-[3px] border-dashed border-nb-ink">
          {ALL_HISTORY.map((item, index) => {
            const description =
              item.bullets.length === 1 ? (
                item.bullets[0].content
              ) : (
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet.label}>{bullet.content}</li>
                  ))}
                </ul>
              );
            return (
              <li className="nb-card relative mb-10 ml-10 p-6" key={index}>
                <span
                  className="absolute -left-[3.6rem] top-5 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-black text-black"
                  style={{ background: DOT_COLORS[index % DOT_COLORS.length] }}
                >
                  <item.Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="mb-2 text-xl sm:text-2xl">
                  {item.title}{" "}
                  {"company" in item && (
                    <a href={item.url} target="_blank" className="nb-link">
                      @ {item.company}
                    </a>
                  )}
                </h2>
                <time className="block mb-3 text-sm font-bold leading-none text-nb-muted">
                  {"company" in item ? item.company : item.degree}
                  {"dates" in item && ` | ${item.dates}`}
                </time>
                <div className="text-base font-normal prose">
                  {description}
                </div>
                {item.moreInfoLink && (
                  <Link href={item.moreInfoLink} className="nb-btn mt-5 !px-4 !py-2 text-sm">
                    See More
                    <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </Layout>
  );
};

export default WorkHistory;
