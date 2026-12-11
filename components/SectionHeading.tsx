// Tilted, hand-drawn "sticker" heading used for page and section titles.
export const SectionHeading: React.FC<{
  children: React.ReactNode;
  /** fill colour; text is always black, which passes AA on every palette fill */
  color?: string;
  note?: string;
  tilt?: string;
  as?: "h1" | "h2";
}> = ({
  children,
  color = "var(--nb-yellow)",
  note,
  tilt = "-rotate-1",
  as: Tag = "h2",
}) => (
  <div className="text-center">
    <Tag
      className={`nb-sketch inline-block border-[3px] border-black px-5 py-2 text-3xl text-black shadow-[6px_6px_0_#000] sm:text-5xl ${tilt}`}
      style={{ background: color }}
    >
      {children}
    </Tag>
    {note && (
      <p className="!mt-5 font-hand text-2xl sm:text-3xl">{note}</p>
    )}
  </div>
);
