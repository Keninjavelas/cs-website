import Link from "next/link";
import type { Metadata } from "next";
import { EmptyState } from "@/components/EmptyState";
import { safeFetchQuery, getErrorMessage } from "@/lib/safe-fetch";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Announcements",
  description:
    "Stay updated with the latest news and updates from IEEE Computer Society HKBK. View all announcements, events, and important information.",
  openGraph: {
    title: "Announcements | IEEE CS HKBK",
    description:
      "Stay updated with the latest news and updates from IEEE Computer Society HKBK.",
    url: "https://ieee-cs-hkbk.vercel.app/announcements",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Announcements | IEEE CS HKBK",
    description:
      "Stay updated with the latest news and updates from IEEE Computer Society HKBK.",
  },
};

interface Announcement {
  id: string;
  title: string;
  slug: string;
  content: string;
  created_at: string;
}

export default async function AnnouncementsPage() {
  // Get excerpt (first 150 chars without Markdown syntax)
  const getExcerpt = (content: string) => {
    return content
      .replace(/[#*[\]()_`]/g, "")
      .slice(0, 150)
      .trim() + (content.length > 150 ? "..." : "");
  };

  // Safely fetch announcements from Supabase
  const result = await safeFetchQuery<Announcement>(async (supabase) => {
    return await supabase
      .from("announcements")
      .select("id, title, slug, content, created_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false });
  });

  const announcements = result.data || [];
  const hasError = result.error !== null;

  return (
    <div className="relative min-h-screen">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-24">
        <div
          className="absolute top-0 left-1/3 w-80 h-80 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                Announcements
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest news and updates from IEEE CS.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

      {hasError ? (
        <EmptyState
          icon="alert"
          title="Unable to Load Announcements"
          description={getErrorMessage(result.error)}
          actionHref="/announcements"
          actionLabel="Try Again"
          showBackButton={true}
        />
      ) : result.isEmpty ? (
        <EmptyState
          icon="inbox"
          title="No Announcements Yet"
          description="We'll share important updates and announcements here. Check back soon!"
          actionHref="/"
          actionLabel="Back to Home"
        />
      ) : (
        <div className="space-y-6">
          {announcements.map((announcement) => (
            <Link key={announcement.id} href={`/announcements/${announcement.slug}`}>
              <div className="glass-card rounded-xl p-6 cursor-pointer hover:-translate-y-1 transition-all duration-300">
                <h2 className="text-2xl font-semibold mb-2 hover:text-primary transition-colors">
                  {announcement.title}
                </h2>
                <p className="text-muted-foreground mb-4">{getExcerpt(announcement.content)}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {new Date(announcement.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-primary font-medium">Read More →</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
    </div>
  );
}
