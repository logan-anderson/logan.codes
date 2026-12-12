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
    <footer className="nb-round mt-16 mb-8 border-[3px] border-nb-ink bg-nb-surface px-4 py-3 shadow-nb-sm sm:px-5 sm:py-3.5">
      <div className="flex flex-col items-center gap-2.5 text-center sm:flex-row sm:justify-center sm:gap-6">
        <p className="!my-0 font-bold">
          &copy; Logan |{" "}
          <Link href={"/resume"} className="nb-link">
            Resume
          </Link>
        </p>
        <nav aria-label="Social profiles">
          <ul className="flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5">
            {socialLinks.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  aria-label={`${item.label} (opens in a new tab)`}
                  title={item.label}
                  className="nb-navlink nb-focus inline-flex h-10 w-10 items-center justify-center !p-0"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FontAwesomeIcon
                    icon={item.icon}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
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
