"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const projects = [
  {
    title: "Women's Representation in Asian Parliaments (1945–2018)",
    subtitle: "MTL5004 – Computer Programming | Data Analysis Project",
    institution: "IIT Delhi",
    date: "Oct 2025",
    description:
      "End-to-end data analysis across 29 Asian countries over seven decades, uncovering policy-driven improvements in women's parliamentary representation.",
    tech: ["Python", "Pandas", "Data Visualization", "EDA", "Trend Analysis"],
    highlights: [
      "Cleaned & integrated multi-source datasets for cross-country comparability",
      "Identified long-term trends and regional leaders",
      "Communicated insights through time-series & distribution visualizations",
    ],
    link: "https://kanishkachahar.lovable.app/pdfs/Kanishka_women_in_parliament_project.pdf",
    github: "https://github.com/kanishkachahar",
  },
];

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-heading">// projects</p>
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-12">
            Featured Work
          </h2>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="glass-card p-6 md:p-8 hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <p className="font-mono text-xs text-accent mb-1">
                    {project.subtitle}
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold heading-text group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-muted text-sm mt-1">
                    {project.institution} • {project.date}
                  </p>
                </div>
                <div className="flex gap-3 mt-3 md:mt-0">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted hover:text-accent transition-colors"
                      aria-label="View project PDF"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted hover:text-accent transition-colors"
                      aria-label="GitHub"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <p className="text-text-muted mb-4">{project.description}</p>

              <ul className="space-y-1 mb-4">
                {project.highlights.map((h) => (
                  <li key={h} className="text-text-muted text-sm flex items-start gap-2">
                    <span className="text-accent mt-1">▹</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 skill-tag"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
