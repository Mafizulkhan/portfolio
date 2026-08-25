"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Experience() {
  const experiences = portfolioData.experience;
  const education = portfolioData.education;

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-900/40">
      {/* Decorative Glow */}
      <div className="absolute top-[30%] left-[5%] w-[300px] h-[300px] bg-accent-glow rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[300px] h-[300px] bg-primary-glow rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            History & <span className="text-accent-gradient">Background</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-4"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Work Experience */}
          <div className="space-y-10">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center space-x-3">
              <Briefcase className="text-accent animate-pulse" size={24} />
              <span>Work Experience</span>
            </h3>
            
            <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-6 space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 sm:pl-10"
                >
                  {/* Node Icon */}
                  <div className="absolute -left-[17px] top-1 p-1 rounded-full bg-slate-950 border-2 border-accent text-accent z-10 flex items-center justify-center">
                    <Briefcase size={12} />
                  </div>

                  {/* Card Container */}
                  <div className="glass-panel p-6 rounded-xl border border-white/5 space-y-3 hover:border-accent/20 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/5 pb-3">
                      <div>
                        <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                        <h5 className="text-sm text-accent font-semibold">{exp.company}</h5>
                      </div>
                      <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-[10px] font-semibold self-start sm:self-center">
                        <Calendar size={10} className="text-accent" />
                        <span>{exp.dates}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {exp.outcomes.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start space-x-2.5 text-slate-300 text-xs leading-relaxed">
                          <CheckCircle size={14} className="text-accent shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Education */}
          <div className="space-y-10">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center space-x-3">
              <GraduationCap className="text-primary animate-pulse" size={24} />
              <span>Education</span>
            </h3>

            <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-6 space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 sm:pl-10"
                >
                  {/* Node Icon */}
                  <div className="absolute -left-[17px] top-1 p-1 rounded-full bg-slate-950 border-2 border-primary text-primary z-10 flex items-center justify-center">
                    <GraduationCap size={12} />
                  </div>

                  {/* Card Container */}
                  <div className="glass-panel p-6 rounded-xl border border-white/5 space-y-3 hover:border-primary/20 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/5 pb-3">
                      <div>
                        <h4 className="text-lg font-bold text-white">{edu.course}</h4>
                        <h5 className="text-sm text-primary font-semibold">{edu.institution}</h5>
                      </div>
                      <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-[10px] font-semibold self-start sm:self-center">
                        <Calendar size={10} className="text-primary" />
                        <span>{edu.year}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-slate-300 text-xs pt-1">
                      <span className="font-semibold text-slate-400">Result:</span>
                      <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-accent font-mono text-[11px]">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
