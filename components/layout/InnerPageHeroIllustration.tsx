import { cn } from "@/lib/utils";

type Variant =
  | "about"
  | "team"
  | "events"
  | "achievements"
  | "membership"
  | "contact";

const variantClassMap: Record<Variant, string> = {
  about: "inner-hero-illustration-about",
  team: "inner-hero-illustration-team",
  events: "inner-hero-illustration-events",
  achievements: "inner-hero-illustration-achievements",
  membership: "inner-hero-illustration-membership",
  contact: "inner-hero-illustration-contact",
};

interface InnerPageHeroIllustrationProps {
  variant: Variant;
}

export function InnerPageHeroIllustration({
  variant,
}: InnerPageHeroIllustrationProps) {
  return (
    <div
      className={cn(
        "inner-hero-illustration pointer-events-none absolute inset-0 overflow-hidden",
        variantClassMap[variant]
      )}
      aria-hidden="true"
    >
      <div className="inner-hero-illustration-core" />
      <div className="inner-hero-illustration-secondary" />
      <div className="inner-hero-illustration-tertiary" />
    </div>
  );
}
