"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, Project } from "@/data/portfolioData";
import { ExternalLink, Code } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import Image from "next/image";

type ProjectCategory = "All" | "Embedded" | "IoT" | "Web Dev" | "AI-ML";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const projects = portfolioData.projects;

  const categories: ProjectCategory[] = ["All", "Embedded", "IoT", "Web Dev", "AI-ML"];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/20">
      {/* Decorative Glow */}
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-primary-glow rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            Featured <span className="text-accent-gradient">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-4"
          />
        </div>

        {/* Category Toggles */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-accent/20 border border-accent/20"
                  : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid with Framer Motion AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-white/5 flex flex-col group h-full"
              >
                {/* Project Image Panel */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-108"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Category Badge overlay */}
                  <span className="absolute top-4 right-4 z-20 px-3 py-1 text-xs font-bold rounded-full bg-slate-900/90 text-accent border border-accent/20 shadow-lg">
                    {project.category}
                  </span>
                </div>

                {/* Content Panel */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs rounded bg-slate-900 border border-slate-800 text-slate-400 flex items-center space-x-1"
                        >
                          <Code size={10} className="text-accent/80" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="flex items-center space-x-4 pt-6 mt-6 border-t border-white/5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors group/link cursor-pointer"
                    >
                      <GithubIcon size={18} className="text-slate-400 group-hover/link:text-white" />
                      <span>Repository</span>
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors group/link cursor-pointer"
                      >
                        <ExternalLink size={18} className="text-slate-400 group-hover/link:text-white" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-400">No projects found in this category.</p>
          </div>
        )}

      </div>
    </section>
  );
}
