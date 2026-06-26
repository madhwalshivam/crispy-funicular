import Image from "next/image";
import { nav, programs, contact, socials } from "@/lib/content";
import Social from "./ui/Social";

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink pt-16">
      <div className="container-x grid gap-12 pb-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden rounded-lg ring-1 ring-white/10">
              <Image src="/logo.png" alt="Gravics logo" fill sizes="44px" className="object-cover" />
            </span>
            <span className="font-display text-2xl tracking-wider text-white">
              GRA<span className="text-brand">VICS</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
            Premium calisthenics coaching. Master your body, build real strength, and join a
            community that trains with purpose.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-white/80 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
              >
                <Social name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Quick Links">
          {nav.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {n.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Programs">
          {programs.map((p) => (
            <FooterLink key={p.title} href="#programs">
              {p.title}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Get In Touch">
          <li className="text-sm text-mute">{contact.address}</li>
          <li>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-sm text-mute hover:text-brand">
              {contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="text-sm text-mute hover:text-brand">
              {contact.email}
            </a>
          </li>
          <li className="text-sm text-mute">{contact.hours}</li>
        </FooterCol>
      </div>

      <div className="border-t border-line py-6">
        <div className="container-x flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-mute">
            © {new Date().getFullYear()} Gravics. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-mute">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="text-sm text-mute transition-colors hover:text-brand">
        {children}
      </a>
    </li>
  );
}
