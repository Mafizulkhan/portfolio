"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Hammer } from "lucide-react";

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-900/60">
      {/* Decorative Glow */}
      <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] bg-accent-glow rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center justify-center space-x-3"
          >
            <span>Technical</span>
            <span className="text-accent-gradient">Skillset</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-4"
          />
        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.skills.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2 border-b border-white/5 pb-4">
                  <Hammer size={18} className="text-accent animate-pulse" />
                  <span>{category.title}</span>
                </h3>
                
                {/* Badges Grid */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className="px-4 py-2 text-sm rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:border-accent/50 hover:bg-accent/10 cursor-default transition-colors duration-300"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Dynamic Tech Bar Overlay */}
              <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden mt-6">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-primary to-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
