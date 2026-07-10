"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

export default function Publications() {
  return (
    <SectionWrapper id="publications">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-heading">// publications</p>
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-12">
            Research & Publications
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-6 md:p-8 hover:border-accent/30 transition-all duration-300"
        >
          <div className="flex items-start gap-4">
            <div className="hidden md:flex w-12 h-12 bg-accent/10 rounded-lg items-center justify-center shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded font-mono">
                  Published Jan 2026
                </span>
                <span className="text-xs px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded font-mono">
                  Springer Nature
                </span>
                <span className="text-xs px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded font-mono">
                  11+ Accesses
                </span>
              </div>
              <h3 className="text-lg md:text-xl font-bold heading-text mb-2">
                Reliability and Signature Evaluation of Juice Clarification Systems of Sugar Industry
              </h3>
              <p className="text-text-muted text-xs mb-1 font-mono">
                Ashish Kumar, <span className="text-accent">Kanishka</span>, Monika Saini
              </p>
              <p className="text-text-muted text-sm mb-3">
                International Conference on Information and Communication Technology for Intelligent Systems (ICTIS 2025)
                <br />
                <span className="text-accent font-mono text-xs">
                  Lecture Notes in Networks and Systems (Vol. 1525), Springer Nature
                </span>
              </p>
              <p className="text-text-muted text-sm mb-4">
                Modeled a complex 8-subsystem industrial Juice Clarification unit as a quantitative
                reliability problem — transforming real-world manufacturing risk into actionable
                maintenance insights. Applied reliability block diagram techniques and probabilistic
                methods (Owen&apos;s and Boland&apos;s approaches) to evaluate system signature, tail signature,
                minimal signature, and the Barlow–Proschan Indicator. Computed Mean Time to Failure
                (MTTF) and expected cost rate to enable data-driven decisions on predictive maintenance
                scheduling, reducing unplanned downtime and optimizing operational expenditure in
                industrial settings.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Probabilistic Modeling", "Reliability Block Diagrams", "System Signatures", "MTTF Analysis", "Cost Optimization", "Industrial Analytics"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 skill-tag"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://doi.org/10.1007/978-981-96-9048-0_3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-mono text-sm hover:underline"
              >
                DOI: 10.1007/978-981-96-9048-0_3
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
