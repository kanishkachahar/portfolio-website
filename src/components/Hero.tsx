"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

const roles = ["Data Scientist", "Data Analyst", "Mathematics Researcher"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayed.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, 80);
    } else if (!isDeleting && displayed.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1));
      }, 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <p className="font-mono text-accent text-sm mb-4">
            $ whoami
          </p>
          <h1 className="text-4xl md:text-6xl font-bold heading-text mb-4">
            Kanishka Chahar
          </h1>
          <div className="h-8 mb-6">
            <span className="font-mono text-xl md:text-2xl text-text-muted">
              {displayed}
            </span>
            <span className="font-mono text-xl md:text-2xl text-accent animate-pulse">
              |
            </span>
          </div>
          <p className="text-text-muted max-w-lg text-lg mb-8">
            M.Sc. Mathematics (Computing) @ IIT Delhi. Turning abstract numbers
            into actionable business decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#publications"
              className="px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-dim transition-all duration-300 text-center"
            >
              View Publications
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-accent text-accent rounded-lg hover:bg-accent-glow transition-all duration-300 font-mono text-center"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/20 to-blue-400/20 animate-pulse-glow" />
            <Image
              src="https://kanishkachahar.lovable.app/assets/profile-photo-BccR-xmd.jpg"
              alt="Kanishka Chahar"
              fill
              className="rounded-full object-cover border-2 border-accent/30 p-1"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
