"use client";

import { motion } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import SectionWrapper from "./SectionWrapper";

const skillData = [
  { skill: "Python", level: 85 },
  { skill: "Statistics", level: 92 },
  { skill: "R", level: 80 },
  { skill: "ML", level: 75 },
  { skill: "Data Viz", level: 88 },
  { skill: "SQL", level: 70 },
  { skill: "Math", level: 95 },
  { skill: "EDA", level: 85 },
];

const toolCategories = [
  {
    title: "Languages & Tools",
    items: ["Python", "R", "MATLAB", "C", "LaTeX", "SQL"],
  },
  {
    title: "Libraries & Frameworks",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "pdfplumber", "Folium", "Flask", "Streamlit"],
  },
  {
    title: "APIs & Cloud",
    items: ["Google Gemini API", "Google Places API", "Vertex AI", "OpenStreetMap API", "OSRM"],
  },
  {
    title: "Data Skills",
    items: [
      "EDA",
      "Data Cleaning",
      "Pipeline Engineering",
      "Statistical Modeling",
      "Geospatial Analysis",
      "Document Parsing",
    ],
  },
  {
    title: "Mathematics",
    items: [
      "Probability Theory",
      "Linear Algebra",
      "Real Analysis",
      "Graph Theory",
      "Reliability Engineering",
      "Optimization",
    ],
  },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-heading">// skills</p>
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-12">
            Technical Arsenal
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6 h-80"
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={skillData}>
                <PolarGrid stroke="#1e1e2e" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: "#8892b0", fontSize: 12 }}
                />
                <Radar
                  name="Skills"
                  dataKey="level"
                  stroke="var(--accent)"
                  fill="var(--accent)"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Skill categories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {toolCategories.map((category, i) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card p-4"
              >
                <h3 className="font-mono heading-text text-xs mb-3 uppercase tracking-wider">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2 py-1 skill-tag"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
