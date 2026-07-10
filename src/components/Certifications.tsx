"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

type CourseStatus = "completed" | "in-progress" | "upcoming";

interface IBMCourse {
  name: string;
  status: CourseStatus;
  proof?: string;
}

const ibmCourses: IBMCourse[] = [
  { name: "What is Data Science?", status: "completed", proof: "/proofs/coursera-what-is-data-science.pdf" },
  { name: "Tools for Data Science", status: "completed", proof: "/proofs/coursera-tools-for-data-science.pdf" },
  { name: "Data Science Methodology", status: "completed", proof: "/proofs/coursera-data-science-methodology.pdf" },
  { name: "Python for Data Science, AI & Development", status: "completed", proof: "/proofs/coursera-python-for-ds.pdf" },
  { name: "Python Project for Data Science", status: "in-progress" },
  { name: "Databases and SQL for Data Science with Python", status: "in-progress" },
  { name: "Data Analysis with Python", status: "upcoming" },
  { name: "Data Visualization with Python", status: "upcoming" },
  { name: "Machine Learning with Python", status: "upcoming" },
  { name: "Applied Data Science Capstone", status: "upcoming" },
];

const statusConfig: Record<CourseStatus, { label: string; color: string; bg: string; border: string }> = {
  completed: { label: "Completed", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
  "in-progress": { label: "In Progress", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  upcoming: { label: "Upcoming", color: "text-text-muted", bg: "bg-white/5", border: "border-white/10" },
};

interface Certification {
  title: string;
  issuer: string;
  detail: string;
  highlight: string | null;
  proof?: string;
}

const certifications: Certification[] = [
  {
    title: "Diploma in Data Science",
    issuer: "IIT Madras",
    detail: "Completed first semester with GPA 9/10. Exited to pursue M.Sc. at IIT Delhi.",
    highlight: "GPA: 9/10",
    proof: "/proofs/iitm-data-science-gradesheet.pdf",
  },
  {
    title: "Foundations of R Software",
    issuer: "NPTEL (IIT Kanpur)",
    detail: "Top 5% nationwide with a score of 94%",
    highlight: "Top 5%",
    proof: "/proofs/nptel-r-software.pdf",
  },
  {
    title: "Introduction to Programming with MATLAB",
    issuer: "Vanderbilt University (Coursera)",
    detail: "Programming fundamentals using MATLAB",
    highlight: null,
    proof: "/proofs/coursera-matlab.pdf",
  },
  {
    title: "Introduction to Graph Theory (With Honors)",
    issuer: "UC San Diego (Coursera)",
    detail: "Completed with Honors distinction",
    highlight: "With Honors",
    proof: "/proofs/coursera-graph-theory.pdf",
  },
  {
    title: "Introductory Course in Real Analysis",
    issuer: "NPTEL (IIT Kharagpur)",
    detail: "Advanced mathematical analysis course",
    highlight: null,
    proof: "/proofs/nptel-real-analysis.pdf",
  },
  {
    title: "Data Science / ML Mentorship Program (DSMP 2.0)",
    issuer: "CampusX",
    detail: "Comprehensive data science and machine learning mentorship",
    highlight: null,
  },
  {
    title: "Generative AI Program",
    issuer: "GrowthSchool & OutSkills",
    detail: "Generative AI concepts and applications",
    highlight: null,
    proof: "/proofs/gen-ai-bootcamp.pdf",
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

export default function Certifications() {
  const [ibmExpanded, setIbmExpanded] = useState(false);

  return (
    <SectionWrapper id="certifications">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-heading">// certifications</p>
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-12">
            Courses & Certifications
          </h2>
        </motion.div>

        {/* IBM Data Science - Expandable Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="glass-card mb-6 overflow-hidden hover:border-accent/30 transition-all duration-300"
        >
          <button
            onClick={() => setIbmExpanded(!ibmExpanded)}
            className="w-full p-5 md:p-6 flex items-start gap-4 text-left"
            aria-expanded={ibmExpanded}
          >
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="heading-text font-semibold text-lg">
                IBM Data Science Professional Certificate
              </h3>
              <p className="text-accent-dim font-mono text-xs mt-0.5">
                Coursera (IBM)
              </p>
              <p className="text-text-muted text-sm mt-1">
                Comprehensive 10-course professional certification covering the full data science workflow.
              </p>
              <span className="inline-block mt-2 text-xs px-2 py-0.5 skill-tag">
                10 courses included
              </span>
            </div>
            <motion.svg
              animate={{ rotate: ibmExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8892b0"
              strokeWidth="2"
              className="shrink-0 mt-1"
            >
              <polyline points="6 9 12 15 18 9" />
            </motion.svg>
          </button>

          <AnimatePresence>
            {ibmExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-5 md:px-6 pb-5 md:pb-6 border-t border-border">
                  <div className="mt-4 space-y-0">
                    {ibmCourses.map((course, idx) => {
                      const status = statusConfig[course.status];
                      return (
                        <div
                          key={course.name}
                          className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-text-muted w-6">
                              {idx + 1}.
                            </span>
                            <span className="text-sm text-text">{course.name}</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 ml-4">
                            <span
                              className={`text-xs px-2 py-0.5 ${status.bg} ${status.color} border ${status.border} rounded font-mono flex items-center gap-1`}
                            >
                              {course.status === "completed" && (
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              )}
                              {course.status === "in-progress" && (
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                  <circle cx="12" cy="12" r="10" />
                                </svg>
                              )}
                              {course.status === "upcoming" && (
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                  <line x1="16" y1="2" x2="16" y2="6" />
                                  <line x1="8" y1="2" x2="8" y2="6" />
                                </svg>
                              )}
                              {status.label}
                            </span>
                            {course.proof && (
                              <a
                                href={course.proof}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-text-muted hover:text-accent transition-colors"
                                aria-label={`View certificate for ${course.name}`}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <ExternalLinkIcon />
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Other certifications grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card p-5 hover:border-accent/30 transition-all duration-300 group relative"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="w-8 h-8 bg-accent/10 rounded flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                    <polyline points="9 11 12 14 22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <div className="flex items-center gap-2">
                  {cert.highlight && (
                    <span className="text-xs px-2 py-0.5 skill-tag">
                      {cert.highlight}
                    </span>
                  )}
                  {cert.proof && (
                    <a
                      href={cert.proof}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted hover:text-accent transition-colors"
                      aria-label={`View proof for ${cert.title}`}
                    >
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="heading-text text-sm font-semibold mb-1 group-hover:text-accent transition-colors">
                {cert.title}
              </h3>
              <p className="text-accent-dim font-mono text-xs mb-2">
                {cert.issuer}
              </p>
              <p className="text-text-muted text-xs">{cert.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
