import Link from "next/link";
import { navLinks, site, telLink } from "@/lib/site";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer data-place="footer" className="bg-forest text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <Logo className="h-auto w-[210px]" />
          <p className="mt-6 max-w-sm text-white/85">
            Honest food for every family. Palm oil today, and more from the farm when it is ready.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 md:col-span-3">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} data-cta={`menu: ${l.label}`} className="hover:underline hover:underline-offset-4">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-3 md:col-span-3">
          <p>Call us</p>
          <a href={telLink} className="font-display text-2xl font-semibold whitespace-nowrap text-butter">
            {site.phoneDisplay}
          </a>
          <Link href="/photo-credits" className="mt-4 text-white/85 hover:underline hover:underline-offset-4">
            Photo credits
          </Link>
          <Link href="/privacy" className="text-white/85 hover:underline hover:underline-offset-4">
            Privacy and tracking choices
          </Link>
        </div>
      </div>
    </footer>
  );
}
