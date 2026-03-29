import Link from "next/link";
import Image from "next/image";
import { Linkedin, Instagram, Mail, MapPin, ExternalLink } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Our Team" },
  { href: "/events", label: "Events" },
  { href: "/achievements", label: "Achievements" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate z-30 bg-[#08111f]/98 backdrop-blur-xl border-t border-primary/20 shadow-[0_-8px_40px_rgba(2,6,23,0.65)] mt-auto">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(180deg, rgba(56,189,248,0.06) 0%, transparent 28%), radial-gradient(circle at top center, rgba(56,189,248,0.08), transparent 42%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">


          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image
                  src="/assets/logo.jpeg"
                  alt="IEEE CS HKBK"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 font-medium leading-tight">
                  IEEE Computer Society
                </p>
                <p className="text-sm font-semibold text-white leading-tight">
                  HKBK Student Chapter
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Advancing technology for humanity through professional development,
              technical excellence, and community engagement at HKBK College of Engineering.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/company/ieee-computer-society-hkbkce/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/ieeecs_hkbkce?igsh=MzBxeHdqdngycnNt&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:hkbk.cs.ieee@gmail.com"
                aria-label="Email"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>


          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <a
                  href="mailto:hkbk.cs.ieee@gmail.com"
                  className="hover:text-primary transition-colors"
                >
                  hkbk.cs.ieee@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>
                  HKBK College of Engineering,
                  <br />
                  Nagawara, Bengaluru 560045
                </span>
              </li>
              <li className="pt-1">
                <a
                  href="https://www.ieee.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                >
                  IEEE.org <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>
            © {currentYear} IEEE Computer Society Student Chapter, HKBK. All rights reserved.
          </p>
          <p>
            Part of the{" "}
            <a
              href="https://www.ieee.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Institute of Electrical and Electronics Engineers
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
