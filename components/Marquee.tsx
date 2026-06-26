const items = [
  "Pull-Ups",
  "Muscle-Ups",
  "Handstands",
  "Front Lever",
  "Planche",
  "Mobility",
  "Strength",
  "Discipline",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line bg-brand py-4">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-heading text-xl font-semibold uppercase tracking-wide text-white sm:text-2xl">
              {item}
            </span>
            <span className="text-white/60" aria-hidden>
              ✕
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
