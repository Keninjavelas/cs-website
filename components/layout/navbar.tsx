"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { createSupabaseBrowser } from "@/lib/supabase-ssr";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/events", label: "Events" },
  { href: "/achievements", label: "Achievements" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkAdminStatus = async () => {
      try {
        const supabase = await createSupabaseBrowser();
        
        // Use getUser() for secure authentication check
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
          setIsAdmin(false);
          setIsLoadingAuth(false);
          return;
        }

        // Check if user exists in public.admins table
        const { data: adminRecord, error: adminError } = await supabase
          .from("admins")
          .select("user_id")
          .eq("user_id", user.id)
          .maybeSingle();

        const isAdminUser = !adminError && !!adminRecord;

        setIsAdmin(isAdminUser);
      } catch {
        setIsAdmin(false);
      } finally {
        setIsLoadingAuth(false);
      }
    };

    checkAdminStatus();
  }, []);

  return (
    <header className={[
      "sticky top-0 z-50 border-b transition-all duration-300",
      scrolled
        ? "bg-[#0B1120]/95 backdrop-blur-xl border-primary/20 shadow-[0_1px_20px_rgba(56,189,248,0.08)]"
        : "bg-[#0B1120] backdrop-blur border-white/10 shadow-lg",
    ].join(" ")}>
      <div className="w-full px-2 sm:px-3 lg:px-4">
        <div className="flex justify-between items-center h-20 sm:h-24">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0 flex-1">
            <Link
              href="/"
              className="flex items-center flex-shrink-0 transition-opacity duration-200 hover:opacity-90 mr-1 sm:mr-4"
              aria-label="HKBK College of Engineering home"
            >
              <div className="relative w-14 h-14 sm:w-20 sm:h-20">
                <Image
                  src="/assets/college-emblem.png"
                  alt="HKBK College of Engineering"
                  fill
                  sizes="(max-width: 640px) 56px, 80px"
                  className="object-contain"
                  priority
                />
              </div>
            </Link>

            <div className="w-px h-12 sm:h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent flex-shrink-0" />

            <Link href="/" className="flex items-center gap-3 sm:gap-4 group min-w-0">
              <div className="relative w-14 h-14 sm:w-20 sm:h-20 flex-shrink-0 transition-opacity duration-200 group-hover:opacity-90">
                <Image
                  src="/assets/logo.jpeg"
                  alt="IEEE Computer Society Chapter"
                  fill
                  sizes="(max-width: 640px) 56px, 80px"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="hidden md:flex flex-col justify-center min-w-0">
                <p className="text-xs uppercase tracking-wider text-gray-400 font-medium leading-tight">
                  IEEE Computer Society
                </p>
                <h1 className="text-sm font-semibold text-white group-hover:text-primary transition-colors leading-tight">
                  HKBK Student Chapter
                </h1>
              </div>

              <div className="hidden sm:flex md:hidden flex-col justify-center min-w-0">
                <p className="text-xs uppercase tracking-wider text-gray-400 font-medium leading-tight">
                  IEEE CS
                </p>
                <h1 className="text-sm font-semibold text-white group-hover:text-primary transition-colors leading-tight">
                  HKBK
                </h1>
              </div>
            </Link>
          </div>

          {/* RIGHT SECTION: Navigation */}
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 justify-end">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 relative group",
                  pathname === link.href
                    ? "text-white bg-white/10"
                    : "text-gray-300 hover:text-white"
                )}
              >
                {link.label}
                
                {/* Underline animation */}
                <span
                  className={cn(
                    "absolute bottom-1 left-3 right-3 h-0.5 bg-primary transition-all duration-200 rounded-full",
                    pathname === link.href ? "w-[calc(100%-24px)]" : "w-0 group-hover:w-[calc(100%-24px)]"
                  )}
                />
              </Link>
            ))}

            {/* Admin Dashboard Link - Only visible for admins */}
            {!isLoadingAuth && isAdmin && (
              <Link
                href="/admin"
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 relative group flex items-center gap-2",
                  pathname.startsWith("/admin")
                    ? "text-white bg-white/10"
                    : "text-gray-300 hover:text-white"
                )}
              >
                <Settings className="h-4 w-4" />
                Admin
                
                {/* Underline animation */}
                <span
                  className={cn(
                    "absolute bottom-1 left-3 right-3 h-0.5 bg-primary transition-all duration-200 rounded-full",
                    pathname.startsWith("/admin") ? "w-[calc(100%-24px)]" : "w-0 group-hover:w-[calc(100%-24px)]"
                  )}
                />
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B1120]/98 backdrop-blur">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium transition-colors border-l-2",
                  pathname === link.href
                    ? "bg-white/10 text-white border-primary"
                    : "text-gray-300 hover:bg-white/10 hover:text-white border-transparent"
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Admin Dashboard Link - Only visible for admins on mobile */}
            {!isLoadingAuth && isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium transition-colors border-l-2",
                  pathname.startsWith("/admin")
                    ? "bg-white/10 text-white border-primary"
                    : "text-gray-300 hover:bg-white/10 hover:text-white border-transparent"
                )}
              >
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Admin Dashboard
                </div>
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
