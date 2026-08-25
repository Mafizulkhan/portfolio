"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Brand */}
          <div className="text-center md:text-left">
            <button
              onClick={handleScrollToTop}
              className="text-lg font-bold text-white tracking-tight hover:text-accent transition-colors cursor-pointer"
            >
              {portfolioData.name}
            </button>
            <p className="text-slate-500 text-xs mt-1">
              Embedded Systems // IoT // Full Stack Engineer
            </p>
          </div>

          {/* Copyright info */}
          <div className="text-slate-500 text-xs text-center order-3 md:order-2">
            &copy; {currentYear} {portfolioData.name}. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4 order-2 md:order-3">
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-accent hover:border-accent/30 transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-accent hover:border-accent/30 transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${portfolioData.email}`}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-accent hover:border-accent/30 transition-all duration-300"
              aria-label="Send Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
