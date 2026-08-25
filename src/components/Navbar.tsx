"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Set background opacity on scroll
      setScrolled(window.scrollY > 20);

      // Track active section
      const scrollPosition = window.scrollY + 100;
      const sections = navItems.map((item) => document.getElementById(item.id));

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-panel py-3 shadow-lg shadow-black/10"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => scrollToSection("hero")}
          >
            <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 text-accent group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-300">
              <Cpu size={20} className="animate-pulse" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-accent transition-colors duration-300">
              {portfolioData.name}
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeSection === item.id
                    ? "bg-accent/10 text-accent border border-accent/20"
                    : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-5 py-2 text-sm font-medium bg-gradient-to-r from-primary to-accent text-white rounded-full hover:brightness-110 hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 cursor-pointer border border-accent/20"
            >
              Resume PDF
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors duration-200 cursor-pointer"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glass-panel border-t border-white/5 transition-all duration-300 overflow-hidden shadow-2xl ${
          isOpen ? "max-h-[400px] opacity-100 py-4" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 cursor-pointer ${
                activeSection === item.id
                  ? "bg-accent/10 text-accent border-l-4 border-accent pl-3"
                  : "text-slate-300 hover:text-white hover:bg-white/5 border-l-4 border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="px-4 pt-4 border-t border-white/5">
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:brightness-110 font-semibold transition-all duration-200"
            >
              View Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
