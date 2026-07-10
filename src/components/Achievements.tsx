"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

interface ProofLink {
  label: string;
  href: string;
}

interface Achievement {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  proofs: ProofLink[];
}

const achievements: Achievement[] = [
  {
    title: "Campus Ambassador — Manipal University Jaipur",
    subtitle: "Manipal University Jaipur (2022–2023)",
    description: "Selected as official campus representative; acted as a liaison between the university and student community.",
    icon: "⭐",
    proofs: [{ label: "", href: "/proofs/campus-ambassador.png" }],
  },
  {
    title: "Republic Day Parade Participant",
    subtitle: "Rajpath, New Delhi — 26 January 2018",
    description: "Selected to march in the national parade; saluted the President of India and participated in the Prime Minister's Rally, marching before the Hon'ble Prime Minister of India.",
    icon: "🇮🇳",
    proofs: [{ label: "", href: "/proofs/republic-day-ncc-certificate.pdf" }],
  },
  {
    title: "IIT JAM 2025 — All India Rank 243 (Mathematics)",
    subtitle: "National-level competitive examination",
    description: "Secured national rank in the Joint Admission Test for M.Sc. programs at Indian Institutes of Technology.",
    icon: "🏆",
    proofs: [{ label: "", href: "/proofs/iit-jam-scorecard.pdf" }],
  },
  {
    title: "Dean's List — Excellence in Academics",
    subtitle: "Manipal University Jaipur",
    description: "Awarded for highest GPA in Third and Fourth Semesters (B.Sc. Hons. Mathematics).",
    icon: "📊",
    proofs: [
      { label: "Sem 3", href: "/proofs/deans-list-3rd-sem.pdf" },
      { label: "Sem 4", href: "/proofs/deans-list-4th-sem.pdf" },
    ],
  },
  {
    title: "NPTEL Top Performer — Foundations of R Software",
    subtitle: "IIT Kanpur",
    description: "Ranked in the Top 5% nationwide with a score of 94%.",
    icon: "📈",
    proofs: [{ label: "", href: "/proofs/nptel-r-software.pdf" }],
  },
  {
    title: "Merit-Based Scholarship Awardee",
    subtitle: "Manipal University Jaipur (2022–23)",
    description: "Awarded for academic excellence and consistent high performance.",
    icon: "🎓",
    proofs: [{ label: "", href: "/proofs/merit-scholarship.pdf" }],
  },
  {
    title: "National Cadet Corps (NCC) — 'A' Certificate",
    subtitle: "NCC Directorate, Rajasthan",
    description: "Successfully completed NCC training, demonstrating discipline, leadership, and service commitment.",
    icon: "🎖️",
    proofs: [{ label: "", href: "/proofs/republic-day-ncc-certificate.pdf" }],
  },
];

function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-heading">// achievements</p>
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-12">
            Recognition & Awards
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card p-5 hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl shrink-0">{item.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="heading-text text-sm font-semibold mb-1 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {item.proofs.length === 1 && (
                        <a
                          href={item.proofs[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-muted hover:text-accent transition-colors mt-0.5"
                          aria-label={`View proof for ${item.title}`}
                        >
                          <ExternalLinkIcon />
                        </a>
                      )}
                      {item.proofs.length > 1 &&
                        item.proofs.map((proof) => (
                          <a
                            key={proof.label}
                            href={proof.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-accent transition-colors flex items-center gap-1 text-[10px] font-mono"
                            aria-label={`View ${proof.label} proof for ${item.title}`}
                          >
                            <span>{proof.label}</span>
                            <ExternalLinkIcon />
                          </a>
                        ))}
                    </div>
                  </div>
                  <p className="text-accent-dim font-mono text-xs mb-2">
                    {item.subtitle}
                  </p>
                  <p className="text-text-muted text-xs">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
