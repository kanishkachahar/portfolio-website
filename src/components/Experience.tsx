"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

interface ProofLink {
  label: string;
  href: string;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
  proofs?: ProofLink[];
}

const experiences: Experience[] = [
  {
    role: "Intern – Data Services (Maps & Toll Systems)",
    company: "Delhivery Limited, Gurgaon",
    period: "May 2026 – Jul 2026",
    points: [
      "Built India's most comprehensive toll plaza master database — 6,500+ plazas with validated lat/longs, per-category pricing (8 vehicle types × 4 journey types), expressway metadata, and source provenance tracking across 35+ columns",
      "Designed to power freight index price prediction, toll-aware route optimization, and a public-facing website where users can look up toll prices or plan journeys with cost estimates",
      "Engineered 5 interconnected pipelines feeding the master DB: FASTag document extraction (638K transactions) → pricing validation → Google Places coordinate verification → coverage gap detection → confidence scoring",
      "Built a production document intelligence system (33K docs/month, 16 formats, Vision AI) and a computer vision pipeline for toll rate boards (6+ languages, 99.8% accuracy) — both serve as pricing data sources",
      "Recognized as 'Best Approach' in internal hackday: vehicle feasibility engine with 97.3% recall using 323K shipment records + Gemini reasoning — built end-to-end in 6.5 hours",
    ],
  },
  {
    role: "Subject Matter Expert – Advanced Mathematics",
    company: "Chegg India",
    period: "Sep 2022 – Jan 2024",
    points: [
      "Solved high-volume undergraduate and advanced-level mathematics problems with high accuracy",
      "Delivered structured, well-documented solutions under strict quality benchmarks",
      "Consistently maintained strong quality ratings across assignments",
    ],
    proofs: [{ label: "", href: "/proofs/chegg-certificate.pdf" }],
  },
  {
    role: "Graphic Designer",
    company: "AIC-MUJ (Atal Incubation Center)",
    period: "Sep 2021 – Mar 2022",
    points: [
      "Designed digital creatives using Adobe Photoshop and Premiere Pro for institutional branding",
      "Collaborated on communication and marketing material for incubation initiatives",
    ],
  },
  {
    role: "General Secretary — Tractrix Club (Mathematics Club)",
    company: "Manipal University Jaipur",
    period: "2022 – 2024",
    points: [
      "Led the university mathematics club, overseeing academic initiatives and problem-solving sessions",
      "Coordinated events, peer-learning discussions, and inter-student collaboration",
      "Strengthened student engagement and mathematical culture on campus",
    ],
    proofs: [
      { label: "2022–23", href: "/proofs/general-secretary-year1.jpeg" },
      { label: "2023–24", href: "/proofs/general-secretary-year2.jpeg" },
    ],
  },
];

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-heading">// experience</p>
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-12">
            Where I&apos;ve Worked
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-4 top-2 w-2 h-2 rounded-full bg-accent -translate-x-[3px]" />

                <div className="glass-card p-5 hover:border-accent/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                    <div className="flex items-start gap-2">
                      <h3 className="heading-text font-semibold">{exp.role}</h3>
                      {exp.proofs && exp.proofs.length === 1 && (
                        <a
                          href={exp.proofs[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-muted hover:text-accent transition-colors mt-1"
                          aria-label={`View certificate for ${exp.role}`}
                        >
                          <ExternalLinkIcon />
                        </a>
                      )}
                      {exp.proofs && exp.proofs.length > 1 &&
                        exp.proofs.map((proof) => (
                          <a
                            key={proof.label}
                            href={proof.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-accent transition-colors flex items-center gap-1 text-[10px] font-mono mt-1"
                            aria-label={`View ${proof.label} certificate for ${exp.role}`}
                          >
                            <span>{proof.label}</span>
                            <ExternalLinkIcon />
                          </a>
                        ))}
                    </div>
                    <span className="font-mono text-xs text-accent shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-accent-dim text-sm font-mono mb-3">
                    @ {exp.company}
                  </p>
                  <ul className="space-y-1">
                    {exp.points.map((point) => (
                      <li
                        key={point}
                        className="text-text-muted text-sm flex items-start gap-2"
                      >
                        <span className="text-accent mt-1">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
