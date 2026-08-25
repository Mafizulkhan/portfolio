"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolioData";
import Image from "next/image";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = portfolioData.roles;
  const period = 2000; // time to wait after completion

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    const handleType = () => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        if (displayedText === currentRole) {
          timer = setTimeout(() => setIsDeleting(true), period);
          return;
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        if (displayedText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden circuit-bg"
    >
      {/* Tech Grid Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-80 pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Details (Col: 7) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-semibold max-w-fit"
            >
              <Terminal size={14} className="animate-pulse" />
              <span>Embedded C++ // Next.js // PCB Design</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h2 className="text-xl sm:text-2xl font-medium text-slate-300">
                Hi, I&apos;m
              </h2>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
                <span className="text-gradient">{portfolioData.name}</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl font-bold h-12 flex items-center text-slate-400 mt-2">
                I am a&nbsp;
                <span className="text-accent-gradient inline-block border-r-2 border-accent animate-blink pr-1 min-w-[20px]">
                  {displayedText}
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
            >
              {portfolioData.oneLiner}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
                <button
                onClick={() => handleScrollTo("projects")}
                className="px-8 py-3.5 bg-gradient-to-r from-primary to-accent hover:brightness-110 text-white font-semibold rounded-lg shadow-lg hover:shadow-accent/25 transition-all duration-300 flex items-center space-x-2 group cursor-pointer border border-accent/20"
              >
                <span>View Projects</span>
                <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => handleScrollTo("contact")}
                className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold rounded-lg border border-slate-700 transition-all duration-300 hover:border-slate-500 cursor-pointer"
              >
                Let&apos;s Connect
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center space-x-4 pt-6"
            >
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={`mailto:${portfolioData.email}`}
                className="p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </div>

          {/* Hero Portrait (Col: 5) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-72 aspect-square sm:w-96 sm:aspect-square"
            >
              {/* Outer Glowing Border */}
              <div className="absolute -inset-2 rounded-[1.75rem] bg-gradient-to-tr from-primary via-accent to-indigo-500 blur-xl opacity-25" />
              
              {/* Static accent frame keeps the artwork crisp and stable. */}
              <div className="absolute -inset-1 rounded-[1.75rem] border border-accent/60 bg-gradient-to-br from-accent/30 via-transparent to-primary/30" />

              {/* AI technology artwork */}
              <div className="absolute inset-0 rounded-[1.5rem] overflow-hidden bg-slate-950 border border-white/15 z-10 shadow-2xl shadow-slate-950/60">
                <Image
                  src="/assets/mafizul-khan.png"
                  alt="Embedded systems and IoT workspace"
                  fill
                  priority
                  className="object-cover object-center transform transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 288px, 384px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-950/10" />
                <div className="absolute inset-3 rounded-[1.25rem] border border-white/15 pointer-events-none" />
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
