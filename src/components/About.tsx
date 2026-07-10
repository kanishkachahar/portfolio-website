"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-heading">// about me</p>
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-8">
            The Intersection of Math & Data
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 text-text-muted leading-relaxed"
          >
            <p>
              I believe data is the key to real progress. While I began with a love
              for Mathematics, it was Statistics that showed me how to turn abstract
              numbers into practical, real-world solutions.
            </p>
            <p>
              My purpose became clear during a research project on System
              Reliability Analysis — building models to calculate component risks
              and estimate maintenance costs. I realized I wanted to directly
              influence important business decisions through data.
            </p>
            <p>
              This led me to pursue my M.Sc. in Mathematics (Computing) at IIT
              Delhi, where I&apos;m mastering advanced statistical methods and machine
              learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            {/* Terminal-style card */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 font-mono text-xs text-text-muted">
                  kanishka.py
                </span>
              </div>
              <pre className="font-mono text-sm text-text-muted overflow-x-auto">
                <code>{`class Kanishka:
    education = "M.Sc. Math (IIT Delhi)"
    undergrad = "B.Sc. Hons Math (MUJ)"
    gpa = {"iitd": 7.4, "muj": 9.61}
    
    strengths = [
        "Deep Analytical Thinking",
        "Statistical Modeling",
        "Visual Communication",
        "Leadership & Discipline"
    ]
    
    seeking = "Data-driven roles"
    status = "Open to opportunities"`}</code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
