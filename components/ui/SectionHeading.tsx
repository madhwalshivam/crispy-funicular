import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const alignCls = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex flex-col ${alignCls} max-w-2xl gap-3 sm:gap-4`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
            <span className="h-px w-8 bg-brand" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={`font-heading text-3xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${
            light ? "text-white" : "text-white"
          }`}
        >
          {title} {highlight && <span className="text-gradient-red">{highlight}</span>}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-mute sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
