"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Code2, Database, Network } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function About() {
  const highlights = [
    {
      icon: <Cpu size={24} className="text-accent group-hover:text-white transition-colors duration-300" />,
      title: "Embedded Hardware & Firmware",
      desc: "Bare-metal & RTOS programming (STM32, ESP32) with sensor communication over SPI, I2C, and UART.",
    },
    {
      icon: <Network size={24} className="text-primary group-hover:text-white transition-colors duration-300" />,
      title: "IoT Solutions & Protocol Mesh",
      desc: "Telemetry node pipelines using low-power LoRaWAN, MQTT, and Modbus RTU communication stacks.",
    },
    {
      icon: <Code2 size={24} className="text-accent group-hover:text-white transition-colors duration-300" />,
      title: "Full Stack Development",
      desc: "Fast, responsive web apps using Next.js, React, Tailwind CSS, and real-time WebSockets integration.",
    },
    {
      icon: <Database size={24} className="text-primary group-hover:text-white transition-colors duration-300" />,
      title: "Data Pipelines & Telemetry",
      desc: "Storing telemetry in relational or time-series databases (PostgreSQL, InfluxDB) and visualizing with Grafana.",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="absolute top-[10%] right-[5%] w-[300px] h-[300px] bg-primary-glow rounded-full blur-[90px] pointer-events-none" />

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
            About <span className="text-accent-gradient">Myself</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-4"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio text & Stats (Col: 5) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-2xl font-bold text-white">
              Who is Mafizul?
            </h3>
            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              {portfolioData.bio}
            </p>
            
            {/* Simple stats panel */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col justify-center">
                <span className="text-3xl font-extrabold text-accent">6+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider mt-1">Featured Projects</span>
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col justify-center">
                <span className="text-3xl font-extrabold text-primary">2+</span>
                <span className="text-xs text-slate-400 uppercase tracking-wider mt-1">Industry Internships</span>
              </div>
            </div>
          </motion.div>

          {/* Highlights grid (Col: 7) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="glass-panel glass-panel-hover p-6 rounded-xl border border-white/5 space-y-4 hover:border-accent/20 group"
              >
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 group-hover:bg-gradient-to-tr group-hover:from-primary group-hover:to-accent transition-all duration-300 w-fit">
                  {highlight.icon}
                </div>
                <h4 className="text-lg font-bold text-white group-hover:text-accent transition-colors">
                  {highlight.title}
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {highlight.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
