import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faCoffee } from "@fortawesome/free-solid-svg-icons";

type SocialLink = {
  href: string;
  label: string;
  icon: IconDefinition;
};

const socialLinks: SocialLink[] = [
  {
    href: "https://github.com/logan-anderson",
    label: "GitHub",
    icon: faGithub,
  },
  {
    href: "https://twitter.com/logan_codes",
    label: "X (Twitter)",
    icon: faTwitter,
  },
  {
    href: "https://www.linkedin.com/in/logan-anderson-tech/",
    label: "LinkedIn",
    icon: faLinkedin,
  },
  {
    href: "https://www.instagram.com/logan_discgolf/",
    label: "Instagram",
    icon: faInstagram,
  },
  {
    href: "https://buymeacoffee.com/logana",
    label: "Buy Me a Coffee",
    icon: faCoffee,
  },
];

const AppFooter = () => {
  return (
    <footer className="nb-round mt-16 mb-8 border-[3px] border-nb-ink bg-nb-surface px-5 py-4 shadow-nb-sm">
      <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-4 sm:gap-y-3 sm:text-left">
        <p className="!my-0 font-bold">
          &copy; Logan |{" "}
          <Link href={"/resume"} className="nb-link">
            Resume
          </Link>
        </p>
        <nav aria-label="Social profiles">
          <ul className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-end">
            {socialLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  title={item.label}
                  className="nb-navlink nb-focus inline-flex items-center gap-1.5 text-sm"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FontAwesomeIcon
                    icon={item.icon}
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};
export default AppFooter;
