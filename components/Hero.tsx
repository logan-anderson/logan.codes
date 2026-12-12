import Link from "next/link";
import Image from "next/image";
import { HeroTyping } from "~/components/HeroTypeing";
import {
  CurlyArrow,
  Rays,
  SmallArrow,
  Squiggle,
  WaveEdge,
} from "~/components/Doodles";
import { HERO_WORDS } from "~/utils/heroTyping";

import profilePic from "~/public/img/Friendly Freckled Mustached Man.png";

const Portrait: React.FC = () => (
  <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[500px] pt-16 sm:pt-20 pb-6">
    <div className="absolute -right-2 -top-2 sm:-right-12 sm:-top-1 z-20 flex flex-col items-end -rotate-3">
      <span className="font-hand text-2xl sm:text-3xl leading-none">
        that&apos;s me!
      </span>
      <CurlyArrow className="w-20 sm:w-24 mt-1 mr-8" />
    </div>

    <div className="relative aspect-[5/4]">
      {/* offset block behind */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 nb-round-alt border-[3px] border-black bg-nb-red"
      />
      {/* main frame */}
      <div className="absolute inset-0 -rotate-2 nb-round border-[3px] border-black bg-nb-blue">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <Rays className="absolute left-1/2 top-[-40%] w-[92%] -translate-x-1/2 text-black" />
        </div>
        {/* clip the sides and (rounded) bottom only, so the head pops out the top */}
        <div
          className="absolute inset-0"
          style={{ clipPath: "inset(-70% 0 0 0 round var(--nb-r-card))" }}
        >
          <Image
            src={profilePic}
            alt="A cartoon illustration of Logan Anderson: smiling, with a mustache and a navy polo shirt"
            preload
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 460px, 320px"
            className="absolute bottom-0 left-1/2 w-[104%] max-w-none -translate-x-1/2 h-auto"
          />
        </div>
      </div>
    </div>
  </div>
);

export const Hero: React.FC = () => {
  return (
    // The hero always sits on yellow, so ink is pinned to black here
    <section
      className="nb-on-yellow relative isolate mb-16 sm:mb-20 text-black"
      style={
        { "--nb-ink": "#000", "--nb-surface": "#fff" } as React.CSSProperties
      }
    >
      {/* full-bleed yellow band; runs up behind the nav */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 -top-48 bottom-0 -z-10 w-screen -translate-x-1/2 bg-nb-yellow"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] pt-6 sm:pt-10 lg:pt-14 pb-10 sm:pb-14">
        <div className="text-center lg:text-left order-2 lg:order-1">
          <span className="nb-tag -rotate-2">👋 Hey there!</span>

          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            <span className="block">
              Hi, I&apos;m{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">Logan</span>
                <Squiggle className="absolute -bottom-3 sm:-bottom-4 left-0 w-full h-4 sm:h-5 text-nb-red" />
              </span>
            </span>
            <span className="mt-6 sm:mt-8 block text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">
              I enjoy{" "}
              <span className="inline-block -rotate-1 nb-sketch border-[3px] border-nb-ink bg-nb-blue px-3 py-1 text-black shadow-nb-sm">
                {/* Invisible copies reserve the widest word so the pill does not
                    collapse while the typewriter deletes. */}
                <span className="inline-grid">
                  {HERO_WORDS.map((word) => (
                    <span
                      key={word}
                      aria-hidden="true"
                      className="pointer-events-none invisible col-start-1 row-start-1 select-none whitespace-pre"
                    >
                      {word}_
                    </span>
                  ))}
                  <span className="col-start-1 row-start-1 whitespace-pre text-left">
                    <HeroTyping />
                  </span>
                </span>
              </span>
            </span>
          </h1>

          <p className="mt-8 text-xl sm:text-2xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
            I&apos;m a full-stack engineer at{" "}
            <Link
              href="https://stripe.com/"
              className="nb-link"
              target="_blank"
              rel="noreferrer"
            >
              Stripe
            </Link>
            , a{" "}
            <a
              href="https://www.instagram.com/logan_discgolf/"
              target="_blank"
              rel="noreferrer"
              className="nb-link"
              style={{ textDecorationColor: "var(--nb-orange)" }}
            >
              disc golf enthusiast
            </a>
            , and I&apos;m building{" "}
            <a
              href="https://www.thefairwayai.com/"
              target="_blank"
              rel="noreferrer"
              className="nb-link"
              style={{ textDecorationColor: "var(--nb-green)" }}
            >
              The Fairway
            </a>{" "}
            — PDGA rules AI with citations.
          </p>

          <div className="mt-10 flex flex-col items-center lg:items-start gap-6">
            <div className="flex flex-wrap gap-5 justify-center lg:justify-start">
              <Link href="/blog" className="nb-btn">
                Read a post
              </Link>
              <Link href="/projects" className="nb-btn nb-btn-yellow !bg-white">
                See projects
              </Link>
            </div>
            <a
              href="https://buymeacoffee.com/logana"
              target="_blank"
              rel="noreferrer"
              className="nb-focus group inline-flex items-center gap-2 font-hand text-2xl hover:underline decoration-nb-orange decoration-[3px] underline-offset-4"
            >
              <SmallArrow className="w-10 transition-transform group-hover:translate-x-1" />
              Buy me a coffee ☕️
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Portrait />
        </div>
      </div>

      {/* one hand-drawn wave closes off the header */}
      <WaveEdge className="absolute left-1/2 top-full -mt-px h-10 sm:h-14 w-screen -translate-x-1/2" />
    </section>
  );
};
