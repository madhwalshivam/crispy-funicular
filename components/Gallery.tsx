import Image from "next/image";
import { images } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const captions = [
  "Bar Work",
  "Skill Training",
  "Outdoor Sessions",
  "Mobility",
  "Community",
  "Strength Holds",
  "Group Classes",
  "Conditioning",
];

export default function Gallery() {
  return (
    <section className="relative bg-ink-soft section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside The"
          highlight="Gravics Floor."
          description="Real sessions, real athletes, real intensity. A glimpse into the training and the community."
        />

        <div className="section-gap columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-3 sm:[&>*]:mb-4">
          {images.gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 4) * 0.06}>
              <figure
                className={`group relative overflow-hidden rounded-2xl border border-white/10 ${
                  i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={src}
                  alt={captions[i % captions.length]}
                  fill
                  sizes="(min-width:1024px) 22vw, (min-width:640px) 30vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="absolute bottom-4 left-4 translate-y-2 text-sm font-semibold uppercase tracking-wide text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {captions[i % captions.length]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
