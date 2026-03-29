"use client";

import { Users } from "lucide-react";
import { motion } from "framer-motion";
import { FlipCard, FlipEffect } from "@/components/team/FlipCard";
import { FacultyCard } from "@/components/team/FacultyCard";
import { InnerPageBackground } from "@/components/layout/InnerPageBackground";
import { InnerPageHeroIllustration } from "@/components/layout/InnerPageHeroIllustration";
import { executiveCommittee, facultyAdvisors } from "@/data/team";
import CountUp from "@/components/count-up";

const effectMap: Record<string, FlipEffect> = {
  "Seema Sultana": "confetti",
  "MD Yusuf Ali": "lightning",
  "Tuba Naaz": "stars",
  "Aryan Kapoor": "matrix",
  "Mohammad Zuhaib Wani": "coins",
  "Shaikh Mohd Amaan": "paint",
};

const imagePositionMap: Record<string, string> = {
  "Tuba Naaz": "center 10%",
  "MD Yusuf Ali": "center 10%",
  "Aryan Kapoor": "center 15%",
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function TeamPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <InnerPageBackground variant="team" />
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-28">
        <InnerPageHeroIllustration variant="team" />
        {/* Left glow */}
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Right glow */}
        <div
          className="absolute top-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(circle, rgba(129,140,248,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Users className="h-4 w-4" />
              THE PEOPLE BEHIND IT
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Meet Our{" "}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                  Team
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Dedicated leaders and contributors driving IEEE CS initiatives at HKBK.
            </p>

            {/* Stats strip */}
            <div className="inline-flex items-center gap-8 bg-white/5 border border-white/10 rounded-full px-8 py-3 text-sm">
              <span className="flex items-center gap-2 text-white/80">
                <span className="text-cyan-400 font-bold text-lg">
                  <CountUp end={executiveCommittee.length} duration={1.2} />
                </span>
                Executive Members
              </span>
              <span className="w-px h-4 bg-white/20" />
              <span className="flex items-center gap-2 text-white/80">
                <span className="text-indigo-400 font-bold text-lg">
                  <CountUp end={facultyAdvisors.length} duration={1.2} />
                </span>
                Faculty Advisors
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Executive Committee */}
        <section className="inner-section-soft rounded-[2rem] border border-white/10 p-6 sm:p-8 mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <h2 className="text-2xl font-semibold">Executive Committee</h2>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
              {executiveCommittee.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {executiveCommittee.map((member, i) => (
              <motion.div
                key={`${member.name}-${member.role}`}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={cardVariants}
              >
                <FlipCard
                  image={member.image}
                  name={member.name}
                  role={member.role}
                  description={member.description}
                  imagePosition={imagePositionMap[member.name]}
                  linkedin={member.linkedin}
                  effect={effectMap[member.name]}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gradient divider */}
        <div className="inner-divider" />

        {/* Faculty Advisors */}
        <section className="inner-section-glass rounded-[2rem] border border-white/10 p-6 sm:p-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <h2 className="text-2xl font-semibold">Faculty Advisors</h2>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs font-bold">
              {facultyAdvisors.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {facultyAdvisors.map((member, i) => (
              <motion.div
                key={`${member.name}-${member.role}`}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={cardVariants}
              >
                <FacultyCard
                  name={member.name}
                  role={member.role}
                  email={member.email || "hkbk.cs.ieee@gmail.com"}
                />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
