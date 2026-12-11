import Link from "next/link";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { Transition } from "@headlessui/react";
import { useState } from "react";
import { AboutFlyout } from "~/components/FlyoutMenu";
// import BlobButton from "../Buttons/HamburgerButton";

export interface NavProps {
  showMobile: boolean;
  setShowMobile: (state: boolean) => void;
}

const AppIcon: React.FC<{
  icon: any;
  link: string;
  label: string;
  disableMargin?: boolean;
}> = (props) => {
  return (
    <a
      href={props.link}
      aria-label={props.label}
      className={`nb-navlink nb-focus inline-flex items-center justify-center !p-1.5 ${
        props.disableMargin ? "" : "ml-1"
      }`}
      target="_blank"
      rel="noreferrer"
    >
      <FontAwesomeIcon icon={props.icon} className="inline-block h-5 w-5" />
    </a>
  );
};

const NavBar = () => {
  const router = useRouter();
  const blogActive = router.pathname.startsWith("/blog");
  const projectsActive = router.pathname.startsWith("/projects");
  const experienceActive = router.pathname.startsWith("/experience");
  const [showMobile, setShowMobile] = useState(false);
  return (
    <>
      <div className="sticky top-0 z-20 pt-3 pb-2">
        <div className="nb-sketch max-w-4xl mx-auto px-3 sm:px-5 border-[3px] border-nb-ink bg-nb-surface shadow-nb-sm">
          <nav className="relative flex items-center justify-between py-2.5">
            <Link
              href="/"
              aria-label="Home"
              className="nb-focus nb-sketch mr-2 inline-block -rotate-2 border-[3px] border-black bg-nb-yellow px-2.5 py-0.5 text-xl font-bold text-black shadow-[3px_3px_0_#000] transition-transform hover:rotate-0"
            >
              {"<Home/>"}
            </Link>
            {/* <BlobButton>Hi</BlobButton> */}

            <div className="hidden md:flex md:items-center">
              <div className="flex items-center gap-3 lg:gap-4">
                <AboutFlyout className="text-center" />
                <Link
                  href="/blog"
                  className="nb-navlink"
                  aria-current={blogActive ? "page" : undefined}
                >
                  Blog
                </Link>
                <Link
                  href="/projects"
                  className="nb-navlink"
                  aria-current={projectsActive ? "page" : undefined}
                >
                  Projects
                </Link>
                <Link
                  href="/experience"
                  className="nb-navlink"
                  aria-current={experienceActive ? "page" : undefined}
                >
                  Experience
                </Link>
              </div>

              <div className="flex items-center gap-1 ml-4 pl-4 border-l-[3px] border-nb-ink">
                <AppIcon
                  icon={faGithub}
                  link="https://github.com/logan-anderson"
                  label="GitHub"
                />
                <AppIcon
                  icon={faTwitter}
                  link="https://twitter.com/logan_codes"
                  label="Twitter"
                />
                <AppIcon
                  icon={faLinkedin}
                  link="https://www.linkedin.com/in/logan-anderson-tech/"
                  label="LinkedIn"
                />
              </div>
            </div>

            <div className="flex items-center md:hidden">
              <button
                type="button"
                className="nb-focus nb-sketch border-[3px] border-nb-ink bg-nb-yellow p-1.5 text-black shadow-[3px_3px_0_var(--nb-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                aria-label="Open menu"
                onClick={() => setShowMobile(true)}
              >
                <svg
                  className="h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </div>
      <MobileNav setShowMobile={setShowMobile} showMobile={showMobile} />
    </>
  );
};

const MobileMenuItem = (props: {
  href: string;
  title: string;
  active: boolean;
}) => {
  return (
    <Link
      href={props.href}
      className="nb-navlink block text-lg"
      aria-current={props.active ? "page" : undefined}
      role="menuitem"
    >
      {props.title}
    </Link>
  );
};

export const MobileNav: React.FC<NavProps> = ({
  showMobile,
  setShowMobile,
}) => {
  const router = useRouter();
  const blogActive = router.pathname.startsWith("/blog");
  const projectsActive = router.pathname.startsWith("/projects");
  const experienceActive = router.pathname.startsWith("/experience");
  return (
    <Transition
      className="fixed top-0 left-0 z-30 origin-top-right w-full"
      show={showMobile}
      enter="duration-150 ease-out"
      enterFrom="opacity-0 scale-95"
      enterTo="opacity-100 scale-100"
      leave="duration-100 ease-in"
      leaveFrom="opacity-100 scale-100"
      leaveTo="opacity-0 scale-95"
    >
      {(ref) => (
        <div ref={ref} className="p-4 transition transform md:hidden">
          <div className="nb-card divide-y-[3px] divide-nb-ink max-w-5xl mx-auto">
            <div className="px-5 pt-4 pb-3 flex items-center justify-between">
              <Link href="/" aria-label="Home" className="no-underline">
                <span className="nb-sketch inline-block -rotate-2 border-[3px] border-black bg-nb-yellow px-2.5 py-0.5 text-2xl font-bold text-black shadow-[3px_3px_0_#000]">
                  {"<Home/>"}
                </span>
              </Link>
              <div className="-mr-2">
                <button
                  type="button"
                  className="nb-focus nb-sketch inline-flex items-center justify-center border-[3px] border-nb-ink bg-nb-red p-1.5 text-black"
                  aria-label="Close menu"
                  onClick={() => setShowMobile(false)}
                >
                  <svg
                    className="h-6 w-6"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="px-4 pt-3 pb-4 space-y-2">
              <AboutFlyout absolute={false} />
              <MobileMenuItem
                title="Blog Posts"
                href="/blog"
                active={blogActive}
              />
              <MobileMenuItem
                title="Projects"
                href="/projects"
                active={projectsActive}
              />
              <MobileMenuItem
                title="Experience"
                href="/experience"
                active={experienceActive}
              />
              <div className="flex gap-2 px-1 pt-3 mt-2">
                <AppIcon
                  icon={faGithub}
                  link="https://github.com/logan-anderson"
                  label="GitHub"
                />
                <AppIcon
                  icon={faTwitter}
                  link="https://twitter.com/logan_codes"
                  label="Twitter"
                />
                <AppIcon
                  icon={faLinkedin}
                  link="https://www.linkedin.com/in/logan-anderson-tech/"
                  label="LinkedIn"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </Transition>
  );
};
export default NavBar;
