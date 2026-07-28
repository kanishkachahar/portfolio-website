"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const projects = [
  {
    title: "Toll Receipt Extraction & Validation Pipeline",
    subtitle: "Document Intelligence | Production System",
    institution: "Internship @ Delhivery",
    date: "Jun 2026",
    description:
      "Production pipeline processing 33,000+ fleet driver toll reimbursement documents per month — extracting structured transaction data from FASTag bank statements (16+ format variants) and physical toll slip photos using PDF table extraction and Vision AI.",
    tech: [
      "Python",
      "Google Gemini Vision API",
      "Vertex AI Batch",
      "pdfplumber",
      "pdf2image",
      "Pandas",
      "TheFuzz",
      "Pillow",
      "JSONL Streaming",
    ],
    highlights: [
      "Built 16+ document format parsers handling 8 different bank statement layouts with multi-page continuation logic",
      "Integrated Gemini 3.1 Flash Lite for scanned/photo documents — 13,406 files processed with token-bucket rate limiting and exponential backoff",
      "Vertex AI batch prediction support for 50% cost reduction ($9 vs $17 for 13K documents) — async processing with job status polling",
      "Crash-safe JSONL streaming architecture: pipeline resumes from exact point of interruption, no duplicate processing",
      "4-tier toll plaza matching system: plaza code → exact name → compact name → fuzzy match (85% threshold) — mapped 99.98% of 638K transactions",
      "Direction detection algorithm pairs single/return trips within 24-hour windows using sliding window logic",
      "Vehicle cross-validation compares extracted VRNs against filename metadata for confidence scoring",
      "Processing manifest with MD5-based change detection — only processes new/modified files on re-runs",
      "Total output: 638,275 transactions extracted, 1,437 unique plazas identified, 7.3% flagged for human review",
    ],
    link: null,
    github: "https://github.com/kanishkachahar/toll-receipts-extraction",
  },
  {
    title: "Vehicle Feasibility Engine",
    subtitle: "ML + LLM | Hackday Build (6.5 hours) | Best Approach Award",
    institution: "Internal Hackday",
    date: "Jun 2026",
    description:
      "Given any origin-destination pair in India, determines which of 11 truck types can realistically serve that route — using a 3-tier statistical model derived from 323K shipment records and 1.6M historical transactions, enhanced with Gemini reasoning.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "PyArrow",
      "Gemini 2.5 Flash",
      "Streamlit",
      "Plotly",
      "Requests",
    ],
    highlights: [
      "3-tier evaluation strategy: exact OD match (22% of routes) → similar route matching (±30% distance) → statistical p5-p95 distance profiling",
      "Strict vehicle mapping: 60+ name variants → 11 standard types with zero-ambiguity rule (rejected 20% of data rather than guess)",
      "Data-inferred city restrictions: detected 78 cities with truck bans from absence patterns in placement data (not LLM hallucinations)",
      "Statistical distance bands derived from real data: each truck type gets a feasible range (p5–p95) and optimal range (p25–p75)",
      "Gemini AI generates route-specific explanations without changing feasibility decisions — $0.57 total for 1,451 routes",
      "Results: 97.3% recall, average 3.0 recommendations per route (tight, not all 11), 2.7s runtime for full test set",
      "Built complete with Streamlit dashboard, validation pipeline, and knowledge base preprocessing in a single 6.5-hour session",
    ],
    link: null,
    github: "https://github.com/kanishkachahar/vehicle-feasibility-engine",
  },
  {
    title: "Toll Benchmarking & Enrichment",
    subtitle: "Data Quality Engineering | Multi-Source Validation | EDA",
    institution: "Professional Project",
    date: "Jun–Jul 2026",
    description:
      "Cross-referencing a 6,500-plaza toll database against TollGuru, Google Places API, and 24,500 live FASTag charges to validate coordinates, detect missing plazas, correct pricing errors, and produce per-source accuracy metrics — with deep EDA diagnostics.",
    tech: [
      "Python",
      "Requests",
      "CSV/JSON (stdlib)",
      "Haversine Geo-matching",
      "SequenceMatcher",
      "Google Places API",
      "Leaflet.js",
      "Mermaid Diagrams",
      "EDA",
      "Statistical Analysis",
    ],
    highlights: [
      "Pipeline 01: Route-level comparison across 59 OD pairs — greedy 1:1 spatial matching (300m radius), close-loop toll expansion, corridor width sweep (100/200m)",
      "Pipeline 02: Google Places API validation of ~2,400 plazas by coordinate source (NHAI, OSM, IDFC, TollGuru) — classifies as VALIDATED, COORD_DRIFT, NAME_MISMATCH, or WRONG_LOCATION",
      "Pipeline 03: FASTag EToll pricing analysis with smart price matching (single/return/CVD detection) and confidence scoring (HIGH/MEDIUM/LOW) based on transaction volume",
      "Full EDA pipeline (9 diagnostic sections): price error by source, direction-of-error analysis, close-loop distance issues, state-wise accuracy, per-vehicle-class validation, inconsistent rate detection",
      "Trust hierarchy framework: NHAI (gazette) > TollGuru (live API) > inferred/internal — used to diagnose root cause of pricing discrepancies",
      "API response caching with deterministic hash keys — $103 one-time Google Places cost, all re-runs free with zero duplicate calls",
      "Waypoint chunking algorithm: handles DLV Route API's 20-waypoint limit by splitting routes into overlapping windows and stitching geometries",
      "Plaza detection recall: 90% at 200m corridor | EToll pricing accuracy: 73.6% exact match, 85.3% within ±5%",
      "Interactive Leaflet maps for every analysis — route selector, colour-coded classifications, per-plaza popups with all metrics",
    ],
    link: null,
    github:
      "https://github.com/kanishkachahar/toll-benchmarking-and-enrichment",
  },
  {
    title: "Toll Price Extraction from Rate Board Photos",
    subtitle: "Computer Vision | Prompt Engineering",
    institution: "Professional Project",
    date: "Jul 2026",
    description:
      "Automated extraction of structured toll pricing data from 498 photographs of Indian highway toll rate boards — multilingual (6+ languages), varied quality, diverse layouts — using Gemini Vision API with carefully engineered prompts.",
    tech: [
      "Python",
      "Google Gemini Vision API (genai SDK)",
      "Pillow",
      "python-dotenv",
      "JSON Schema Validation",
      "Prompt Engineering",
    ],
    highlights: [
      "99.8% success rate (497/498 images) — handles Hindi, Telugu, Marathi, Gujarati, Kannada, Tamil boards",
      "10KB engineered prompt with explicit multilingual mapping tables, layout pattern descriptions, and confidence-preserving null rules",
      "Normalized output: 9 vehicle categories × 4 journey types per image, with strict null vs '0' semantics (unknown vs explicitly free)",
      "Resume-capable pipeline: --resume flag skips completed images, safe to interrupt and restart",
      "Total cost: $0.75 for 498 images using gemini-3.1-flash-lite ($0.0015/image) — 49 minutes processing",
      "Exponential backoff retry strategy with early-abort (3 consecutive failures → stop, prevents wasting API quota)",
      "Schema validation + normalization ensures every output has identical structure regardless of what the model returns",
    ],
    link: null,
    github: "https://github.com/kanishkachahar/toll-price-extraction",
  },
  {
    title: "Toll Pricing & Expressway Data System",
    subtitle: "Data Pipeline | Multi-Source Integration | EDA",
    institution: "Internship @ Delhivery",
    date: "May 2026",
    description:
      "Comprehensive toll pricing database for Indian expressways and highways — combines FASTag transaction data (224K records), NHAI official records, TollGuru API, OSM polylines, and Google Places into a unified master dataset with per-km pricing, EDA, and interactive review tools.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Requests",
      "Folium",
      "OpenStreetMap API",
      "OSRM",
      "Google Places API",
      "Google Directions API",
      "Gemini AI",
      "Flask",
      "osmium",
      "EDA",
    ],
    highlights: [
      "Unified 4,458-plaza master dataset merging 6 independent sources with source-priority resolution (NHAI > IDFC > TollGuru > OSM)",
      "OSM expressway polyline extraction: graph-based single-carriageway chaining for 27 expressways — avoids ramps and parallel roads automatically",
      "Rate-per-km computation for both flat tolls (NHAI tollable length) and closed-loop tolls (API road distance between entry-exit pairs)",
      "EDA on 224K FASTag transactions: price distributions, inconsistent rate detection, expressway entry-exit pair identification, vehicle class patterns",
      "Identified 196 toll plazas in FASTag data that are NOT in the official NHAI database — discovered via transaction pattern analysis",
      "Interactive Flask + Leaflet review tool: map-based pricing type classification (flat/close_loop/remove) with real-time backend persistence and CSV export",
      "Google Places discovery: searches 'toll plaza' every 15km along expressway polylines, deduplicates within 300m of known plazas",
      "Gemini AI validation for ambiguous name matches between sources — handles spelling variations and regional language differences",
      "API chunking: handles 20-waypoint limit by splitting routes into overlapping windows with geometry stitching for 27 expressways",
    ],
    link: null,
    github: "https://github.com/kanishkachahar/tolls",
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
          <h2 className="text-3xl md:text-4xl font-bold heading-text mb-4">
            Projects
          </h2>
          <p className="text-text-muted mb-12 max-w-3xl">
            Built during my internship at India&apos;s largest logistics company — 5 interconnected data pipelines
            that produce a production-grade toll plaza master database (6,500+ plazas, validated coordinates, pricing for 8 vehicle categories).
            Designed to power freight index price prediction, toll-aware route optimization, and a public-facing website where users can look up toll prices for any journey or plan routes with toll cost estimates.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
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
                      aria-label="View project"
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
