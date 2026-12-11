"use client";
import React, { useState } from "react";
import { cn } from "~/lib/utils";
import { RESUME_INFO, WorkExperience } from "~/data/resume";
import Link from "next/link";
import Image from "next/image";

const STICKER_COLORS = [
  "var(--nb-yellow)",
  "var(--nb-red)",
  "var(--nb-blue)",
];

export const Card = React.memo(
  ({
    experience,
    index,
    hovered,
    setHovered,
  }: {
    experience: WorkExperience;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "nb-card nb-lift overflow-hidden isolate h-72 md:h-96 w-full relative",
        hovered !== null && hovered !== index && "md:opacity-80"
      )}
    >
      {/* Background image - only visible when not hovered */}
      {experience.img && (
        <div
          className={cn(
            "absolute inset-0 w-full h-full transition-opacity duration-300",
            hovered === index ? "opacity-0" : "opacity-100"
          )}
        >
          <Image
            src={experience.img}
            alt={`${experience.company} background`}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      )}

      {/* Default view - job title and company */}
      <div
        className="absolute inset-0 flex flex-col p-6 transition-opacity duration-300 justify-start items-start"
        style={{ backgroundColor: experience.img ? "transparent" : "" }}
      >
        <div
          className={cn(
            "border-[3px] border-black px-4 py-2 text-black shadow-[4px_4px_0_#000]",
            index % 2 === 0 ? "-rotate-1 nb-round" : "rotate-1 nb-round-alt"
          )}
          style={{ background: STICKER_COLORS[index % STICKER_COLORS.length] }}
        >
          <h3 className="text-2xl mb-1">{experience.company}</h3>
          <div className="text-base font-bold">{experience.title}</div>
          <div className="text-sm font-medium">{experience.dates}</div>
        </div>
      </div>

      {/* Hover view - details */}
      <div
        className={cn(
          "absolute inset-0 bg-nb-surface text-nb-ink flex flex-col p-6 transition-all duration-200 motion-reduce:transition-none",
          hovered === index
            ? "opacity-100 transform-none"
            : "opacity-0 translate-y-8"
        )}
      >
        <h3 className="text-xl md:text-2xl mb-1">
          {experience.url || experience.moreInfoLink ? (
            <Link
              href={experience.url || experience.moreInfoLink || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-link inline-flex items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {experience.company}
              <svg
                className="ml-1 w-4 h-4"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </Link>
          ) : (
            <span>
              {experience.company}
            </span>
          )}
        </h3>
        <p className="text-sm font-bold text-nb-muted mb-4">
          {experience.dates}
        </p>
        <ul className="space-y-2 text-sm text-nb-ink flex-1 overflow-y-auto">
          {experience.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start">
              <span
                aria-hidden="true"
                className="mr-2 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-nb-ink"
                style={{ background: STICKER_COLORS[index % STICKER_COLORS.length] }}
              />
              <span>{bullet.content}</span>
            </li>
          ))}
        </ul>
        {(experience.moreInfoLink || experience.url) && (
          <Link
            href={experience.moreInfoLink || experience.url}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn mt-4 self-start !px-3 !py-1.5 text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            Learn More
            <svg
              className="ml-1 w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        )}
      </div>
    </div>
  )
);

Card.displayName = "Card";

type Card = {
  title: string;
  src: string;
};

export function ExperienceCards() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="relative  mx-auto">
      <div className="mt-12 mx-auto grid gap-8 lg:grid-cols-3">
        {RESUME_INFO.experience
          .filter((experience) => !experience.hideFromResume)
          .map((experience, index) => (
            <Card
              key={experience.company}
              experience={experience}
              index={index}
              hovered={hovered}
              setHovered={setHovered}
            />
          ))}
      </div>
    </div>
  );
}
