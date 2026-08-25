"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setStatus("loading");

    try {
      // Simulate form submission to look smooth and premium
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Reset form and show success
      setFormData({ name: "", email: "", subject: "", message: "" });
      setStatus("success");
      
      // Reset status back to idle after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/60">
      {/* Decorative Glow */}
      <div className="absolute bottom-[5%] right-[15%] w-[350px] h-[350px] bg-accent-glow rounded-full blur-[100px] pointer-events-none" />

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
            Get In <span className="text-accent-gradient">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-4"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Panel (Col: 5) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">
                Let's discuss a project!
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Whether you have an embedded firmware challenge, an IoT architecture query, or want to build a modern full stack application, my inbox is always open. I'll get back to you within 24 hours.
              </p>
            </div>

            {/* Social cards */}
            <div className="space-y-4 my-8 lg:my-0">
              {/* Email */}
              <a
                href={`mailto:${portfolioData.email}`}
                className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-accent group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-primary group-hover:to-accent transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">Email</span>
                  <span className="text-slate-200 group-hover:text-white transition-colors text-sm sm:text-base break-all">
                    {portfolioData.email}
                  </span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-accent group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-primary group-hover:to-accent transition-all duration-300">
                  <LinkedinIcon size={20} />
                </div>
                <div>
                  <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">LinkedIn</span>
                  <span className="text-slate-200 group-hover:text-white transition-colors text-sm sm:text-base">
                    mafizul-khan
                  </span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-accent group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-primary group-hover:to-accent transition-all duration-300">
                  <GithubIcon size={20} />
                </div>
                <div>
                  <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">GitHub</span>
                  <span className="text-slate-200 group-hover:text-white transition-colors text-sm sm:text-base">
                    mafizulkhan
                  </span>
                </div>
              </a>
            </div>
            
            <div className="text-xs text-slate-500">
              * Form submissions are mocked for this prototype. Update the form destination in <code className="text-slate-400">src/components/Contact.tsx</code> to activate live delivery.
            </div>
          </motion.div>

          {/* Form Panel (Col: 7) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-white/5 relative"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-300">
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    placeholder="John Doe"
                  />
                </div>
                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-300">
                    Your Email <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-300">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                  placeholder="Embedded project consultation"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-300">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full glass-input px-4 py-3 rounded-lg text-sm resize-none"
                  placeholder="Describe your project goals..."
                />
              </div>

              {/* Status Message Display */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-lg text-sm"
                >
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>Your message was sent successfully! I will contact you shortly.</span>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 border border-rose-500/20 p-4 rounded-lg text-sm"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className={`w-full py-4 bg-gradient-to-r from-primary to-accent hover:brightness-110 text-white font-semibold rounded-lg shadow-lg hover:shadow-accent/25 transition-all duration-300 flex items-center justify-center space-x-2 border border-accent/20 cursor-pointer ${
                  status === "loading" ? "opacity-75 cursor-not-allowed" : ""
                }`}
              >
                {status === "loading" ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
