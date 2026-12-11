import Layout from "~/components/layout/Layout";
import BlogCard from "~/components/BlogCard";
import { FeaturedPost } from "~/components/FeaturedPost";
import { Hero } from "~/components/Hero";
import { ProjectCard } from "~/components/ProjectCard";
import Link from "next/link";
import { NextPage } from "next";
import { ExperienceCards } from "~/components/ui/experience-cards";
import { SectionHeading } from "~/components/SectionHeading";
import {
  getHomepageProject,
  resolveHomepagePosts,
  toCardPost,
} from "~/utils/homepage";
import { getAllPosts, isPublished, sortByDateDesc } from "~/utils/posts";
import { toHomepageEdge } from "~/utils/cardPost";
import { Projects } from "~/pages/projects";
import projectsJson from "../content/projects.json";

interface Props {
  featuredPost: ReturnType<typeof toCardPost> | null;
  recentPosts: ReturnType<typeof toCardPost>[];
  homeProject: Projects | null;
}

const sectionLinkClassName = "nb-btn";

const IndexPage: NextPage<Props> = ({
  featuredPost,
  recentPosts,
  homeProject,
}) => {
  return (
    <>
      <Layout title="Home" preview={false}>
        <Hero />
        <div className="flex flex-col gap-24 mt-16 pb-8">
          <section id="experience">
            <div className="mb-4">
              <SectionHeading color="var(--nb-yellow)">
                Where I&apos;ve worked
              </SectionHeading>
            </div>
            <ExperienceCards />
            <div className="mt-12 text-center">
              <Link href="/experience" className={sectionLinkClassName}>
                View all experience
                <svg
                  className="ml-2 w-4 h-4"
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
          </section>

          {featuredPost && (
            <section>
              <div className="nb-round-block relative border-[3px] border-nb-ink bg-nb-blue text-black shadow-nb pt-14 pb-16 px-4 sm:px-6 lg:pt-20 lg:pb-24 lg:px-8">
                <div className="relative max-w-7xl mx-auto">
                  <SectionHeading
                    color="var(--nb-yellow)"
                    note="From the notebook."
                    tilt="rotate-1"
                  >
                    Something I&apos;ve written
                  </SectionHeading>
                  <div className="mt-12 max-w-3xl mx-auto">
                    <FeaturedPost post={featuredPost} />
                  </div>
                  {recentPosts.length > 0 && (
                    <div className="mt-10 max-w-3xl mx-auto grid gap-6 sm:grid-cols-2">
                      {recentPosts.map((post, i) => (
                        <BlogCard
                          key={post.fileName}
                          post={post}
                          small
                          accent={i % 2 === 0 ? "var(--nb-yellow)" : "var(--nb-red)"}
                        />
                      ))}
                    </div>
                  )}
                  <div className="mt-12 text-center">
                    <Link
                      href="/blog"
                      className="nb-btn nb-btn-yellow !border-black"
                    >
                      View all posts
                      <svg
                        className="ml-2 w-4 h-4"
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
              </div>
            </section>
          )}

          {homeProject && (
            <section>
              <SectionHeading
                color="var(--nb-green)"
                note="What I'm building now."
              >
                What I&apos;m building
              </SectionHeading>
              <div className="mt-12 max-w-xl mx-auto">
                <ProjectCard project={homeProject} />
              </div>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
                {homeProject.website && (
                  <a
                    href={homeProject.website}
                    target="_blank"
                    rel="noreferrer"
                    className="nb-link text-lg"
                  >
                    Visit live site
                  </a>
                )}
                <Link href="/projects" className={sectionLinkClassName}>
                  View all projects
                  <svg
                    className="ml-2 w-4 h-4"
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
            </section>
          )}
        </div>
      </Layout>
    </>
  );
};

export const getStaticProps = async function () {
  // the 10 most recent live posts (no drafts or scheduled posts)
  const recent = sortByDateDesc(getAllPosts().filter((post) => isPublished(post)))
    .slice(0, 10)
    .map(toHomepageEdge);

  const { featured, secondary } = resolveHomepagePosts(recent);
  const homeProject = getHomepageProject(
    projectsJson.projects as Projects[]
  );

  return {
    // picks up scheduled posts once their date has passed
    revalidate: 3600,
    props: {
      featuredPost: featured?.node ? toCardPost(featured.node) : null,
      recentPosts: secondary
        .filter((edge) => edge.node)
        .map((edge) => toCardPost(edge.node!)),
      homeProject,
    },
  };
};

export default IndexPage;
