"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Hammer,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Save,
  LogOut,
  Plus,
  Trash2,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Upload
} from "lucide-react";
import { PortfolioData, Project, Experience, Education, SkillCategory } from "@/data/portfolioData";
import Link from "next/link";

type TabId = "profile" | "skills" | "projects" | "experience" | "education";

export default function AdminDashboard() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Auth Check
    const passcode = localStorage.getItem("admin_passcode");
    if (passcode !== "admin123") {
      router.push("/admin/login");
      return;
    }

    // Load data from backend API
    const loadData = async () => {
      try {
        const res = await fetch("/api/portfolio");
        if (!res.ok) throw new Error("Failed to load portfolio data.");
        const portfolioJson = await res.json();
        setData(portfolioJson);
      } catch (err) {
        showNotification("error", "Error loading portfolio configuration.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_passcode");
    router.push("/admin/login");
  };

  // General field change handler
  const handleFieldChange = (field: keyof PortfolioData, value: any) => {
    if (!data) return;
    setData((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  // Array Roles updates
  const handleRoleChange = (index: number, value: string) => {
    if (!data) return;
    const updatedRoles = [...data.roles];
    updatedRoles[index] = value;
    handleFieldChange("roles", updatedRoles);
  };

  const handleAddRole = () => {
    if (!data) return;
    handleFieldChange("roles", [...data.roles, "New Role Title"]);
  };

  const handleRemoveRole = (index: number) => {
    if (!data) return;
    handleFieldChange("roles", data.roles.filter((_, i) => i !== index));
  };

  // CRUD Skills
  const handleSkillChange = (catIndex: number, skillIndex: number, value: string) => {
    if (!data) return;
    const updatedSkills = JSON.parse(JSON.stringify(data.skills)) as SkillCategory[];
    updatedSkills[catIndex].skills[skillIndex] = value;
    handleFieldChange("skills", updatedSkills);
  };

  const handleAddSkill = (catIndex: number) => {
    if (!data) return;
    const updatedSkills = JSON.parse(JSON.stringify(data.skills)) as SkillCategory[];
    updatedSkills[catIndex].skills.push("New Skill");
    handleFieldChange("skills", updatedSkills);
  };

  const handleRemoveSkill = (catIndex: number, skillIndex: number) => {
    if (!data) return;
    const updatedSkills = JSON.parse(JSON.stringify(data.skills)) as SkillCategory[];
    updatedSkills[catIndex].skills = updatedSkills[catIndex].skills.filter((_, i) => i !== skillIndex);
    handleFieldChange("skills", updatedSkills);
  };

  // CRUD Projects
  const handleProjectFieldChange = (index: number, field: keyof Project, value: any) => {
    if (!data) return;
    const updatedProjects = [...data.projects];
    updatedProjects[index] = { ...updatedProjects[index], [field]: value };
    handleFieldChange("projects", updatedProjects);
  };

  const handleAddProject = () => {
    if (!data) return;
    const newProject: Project = {
      id: "new-project-" + Date.now(),
      title: "New Project",
      category: "IoT",
      description: "Enter project details here...",
      image: "/assets/projects/rfid-attendance.png",
      github: "https://github.com/mafizulkhan",
      tags: ["ESP32", "Arduino"],
      featured: false
    };
    handleFieldChange("projects", [newProject, ...data.projects]);
  };

  const handleRemoveProject = (index: number) => {
    if (!data) return;
    handleFieldChange("projects", data.projects.filter((_, i) => i !== index));
  };

  // CRUD Experiences
  const handleExpFieldChange = (index: number, field: keyof Experience, value: any) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    updatedExp[index] = { ...updatedExp[index], [field]: value };
    handleFieldChange("experience", updatedExp);
  };

  const handleAddExp = () => {
    if (!data) return;
    const newExp: Experience = {
      id: "new-exp-" + Date.now(),
      company: "Company Name",
      role: "Job Role Title",
      dates: "Dates Range",
      outcomes: ["Bullet achievement 1", "Bullet achievement 2"]
    };
    handleFieldChange("experience", [...data.experience, newExp]);
  };

  const handleRemoveExp = (index: number) => {
    if (!data) return;
    handleFieldChange("experience", data.experience.filter((_, i) => i !== index));
  };

  const handleExpOutcomeChange = (expIdx: number, outcomeIdx: number, value: string) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    updatedExp[expIdx].outcomes[outcomeIdx] = value;
    handleFieldChange("experience", updatedExp);
  };

  const handleAddExpOutcome = (expIdx: number) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    updatedExp[expIdx].outcomes.push("New outcome bullet point...");
    handleFieldChange("experience", updatedExp);
  };

  const handleRemoveExpOutcome = (expIdx: number, outcomeIdx: number) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    updatedExp[expIdx].outcomes = updatedExp[expIdx].outcomes.filter((_, i) => i !== outcomeIdx);
    handleFieldChange("experience", updatedExp);
  };

  // CRUD Education
  const handleEduFieldChange = (index: number, field: keyof Education, value: any) => {
    if (!data) return;
    const updatedEdu = [...data.education];
    updatedEdu[index] = { ...updatedEdu[index], [field]: value };
    handleFieldChange("education", updatedEdu);
  };

  const handleAddEdu = () => {
    if (!data) return;
    const newEdu: Education = {
      course: "Degree Name",
      institution: "College/School",
      year: "Year",
      grade: "Grade/Result"
    };
    handleFieldChange("education", [...data.education, newEdu]);
  };

  const handleRemoveEdu = (index: number) => {
    if (!data) return;
    handleFieldChange("education", data.education.filter((_, i) => i !== index));
  };

  // Submit to Server API
  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setErrorNotification("");

    try {
      const passcode = localStorage.getItem("admin_passcode") || "";
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Passcode": passcode
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorJson = await res.json();
        throw new Error(errorJson.error || "Save operation failed.");
      }

      showNotification("success", "Portfolio configurations saved successfully.");
    } catch (err: any) {
      showNotification("error", err.message || "Failed to commit changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      showNotification("error", "Only PDF files are allowed.");
      return;
    }

    setUploadingResume(true);

    try {
      const passcode = localStorage.getItem("admin_passcode") || "";
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch("/api/upload-resume", {
        method: "POST",
        headers: {
          "X-Admin-Passcode": passcode,
        },
        body: formData,
      });

      if (!res.ok) {
        const errorJson = await res.json();
        throw new Error(errorJson.error || "Upload failed.");
      }

      const resData = await res.json();
      handleFieldChange("resumeUrl", resData.resumeUrl);
      showNotification("success", "Resume PDF uploaded successfully. Remember to save changes.");
    } catch (err: any) {
      showNotification("error", err.message || "Failed to upload resume file.");
    } finally {
      setUploadingResume(false);
      e.target.value = "";
    }
  };

  const setErrorNotification = (msg: string) => {
    if (msg) showNotification("error", msg);
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center space-y-4">
          <svg className="animate-spin h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-slate-400 text-sm">Loading config dataset...</span>
        </div>
      </main>
    );
  }

  if (!data) return null;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans pb-12">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-white/5 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Link
              href="/"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-white flex items-center space-x-2">
                <span>Site Admin Panel</span>
              </h1>
              <p className="text-slate-400 text-xs mt-0.5">Control live details of your portfolio site</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className={`px-5 py-2.5 bg-accent hover:brightness-110 text-slate-950 font-bold rounded-lg transition-all flex items-center space-x-2 cursor-pointer ${saving ? "opacity-75 cursor-wait" : ""
                }`}
            >
              {saving ? (
                <svg className="animate-spin h-4 w-4 text-slate-950" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <Save size={16} />
              )}
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-slate-850 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 font-semibold rounded-lg border border-slate-800 hover:border-rose-500/20 transition-all cursor-pointer"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Floating Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div
            className={`flex items-center space-x-3 p-4 rounded-xl shadow-2xl border ${notification.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                : "bg-rose-500/10 border-rose-500/20 text-rose-400"
              }`}
          >
            {notification.type === "success" ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-semibold">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Dashboard Body Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Tab switcher navigation (Col: 3) */}
          <div className="lg:col-span-3 space-y-2">
            {[
              { id: "profile", label: "General Profile", icon: <User size={18} /> },
              { id: "skills", label: "Skills List", icon: <Hammer size={18} /> },
              { id: "projects", label: "Projects List", icon: <FolderGit2 size={18} /> },
              { id: "experience", label: "Work Experience", icon: <Briefcase size={18} /> },
              { id: "education", label: "Education History", icon: <GraduationCap size={18} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabId)}
                className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl font-semibold text-sm transition-all border cursor-pointer ${activeTab === tab.id
                    ? "bg-accent/10 border border-accent/20 text-accent"
                    : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Right Column: Active Tab form content (Col: 9) */}
          <div className="lg:col-span-9 glass-panel p-8 rounded-2xl border border-white/5 space-y-6">

            {/* TAB 1: PROFILE GENERAL FIELDS */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white border-b border-white/5 pb-3">General Information</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      value={data.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Title / Headline</label>
                    <input
                      type="text"
                      value={data.title}
                      onChange={(e) => handleFieldChange("title", e.target.value)}
                      className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Phone</label>
                    <input
                      type="text"
                      value={data.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</label>
                    <input
                      type="text"
                      value={data.location}
                      onChange={(e) => handleFieldChange("location", e.target.value)}
                      className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">One-Liner pitch</label>
                  <input
                    type="text"
                    value={data.oneLiner}
                    onChange={(e) => handleFieldChange("oneLiner", e.target.value)}
                    className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Detailed Professional Bio</label>
                  <textarea
                    value={data.bio}
                    onChange={(e) => handleFieldChange("bio", e.target.value)}
                    rows={4}
                    className="w-full glass-input px-4 py-3 rounded-lg text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">GitHub URL</label>
                    <input
                      type="text"
                      value={data.github}
                      onChange={(e) => handleFieldChange("github", e.target.value)}
                      className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">LinkedIn URL</label>
                    <input
                      type="text"
                      value={data.linkedin}
                      onChange={(e) => handleFieldChange("linkedin", e.target.value)}
                      className="w-full glass-input px-4 py-3 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Resume PDF</label>
                    <div className="flex flex-col gap-2">
                      <div className="relative w-fit">
                        <input
                          type="file"
                          accept=".pdf"
                          id="resume-upload"
                          disabled={uploadingResume}
                          onChange={handleResumeUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="resume-upload"
                          className={`px-5 py-3 bg-slate-900 hover:bg-slate-800 text-accent hover:text-white border border-slate-800 hover:border-accent/20 text-xs font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${uploadingResume ? "opacity-50 cursor-wait" : ""
                            }`}
                        >
                          {uploadingResume ? (
                            <>
                              <svg className="animate-spin h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <Upload size={14} />
                              <span>Upload New PDF</span>
                            </>
                          )}
                        </label>
                      </div>
                      {data.resumeUrl && (
                        <p className="text-xs text-slate-500 truncate">
                          Current: <span className="text-accent/70">{data.resumeUrl.split("?")[0]}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Array Roles edit */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Typing Hero Roles</label>
                    <button
                      type="button"
                      onClick={handleAddRole}
                      className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-accent hover:text-white rounded text-xs transition cursor-pointer"
                    >
                      <Plus size={12} />
                      <span>Add Role</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {data.roles.map((role, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={role}
                          onChange={(e) => handleRoleChange(idx, e.target.value)}
                          className="w-full glass-input px-4 py-2.5 rounded-lg text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveRole(idx)}
                          className="p-2.5 rounded bg-slate-900 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 border border-slate-800 hover:border-rose-500/20 cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: SKILLS LIST CONFIG */}
            {activeTab === "skills" && (
              <div className="space-y-8">
                <h3 className="text-xl font-bold text-white border-b border-white/5 pb-3">Technical Skill Categories</h3>

                {data.skills.map((category, catIdx) => (
                  <div key={catIdx} className="space-y-4 p-5 rounded-xl bg-slate-900/40 border border-white/5">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="font-bold text-sm text-accent uppercase tracking-wider">{category.title}</span>
                      <button
                        type="button"
                        onClick={() => handleAddSkill(catIdx)}
                        className="flex items-center space-x-1 px-2.5 py-1 bg-slate-950 hover:bg-slate-900 text-accent hover:text-white rounded border border-slate-800 text-xs cursor-pointer"
                      >
                        <Plus size={10} />
                        <span>Add tag</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {category.skills.map((skill, skillIdx) => (
                        <div key={skillIdx} className="flex items-center space-x-1 px-3 py-1.5 rounded bg-slate-950 border border-slate-800 text-sm">
                          <input
                            type="text"
                            value={skill}
                            onChange={(e) => handleSkillChange(catIdx, skillIdx, e.target.value)}
                            className="bg-transparent border-none text-slate-200 focus:outline-none focus:text-white text-xs w-28 text-center"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(catIdx, skillIdx)}
                            className="text-slate-500 hover:text-rose-400 transition"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: PROJECTS PANEL */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <h3 className="text-xl font-bold text-white">Project Work List</h3>
                  <button
                    type="button"
                    onClick={handleAddProject}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-slate-900 border border-slate-800 text-accent hover:text-white rounded-lg text-sm transition cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="space-y-8">
                  {data.projects.map((project, idx) => (
                    <div key={project.id} className="p-6 rounded-xl bg-slate-900/40 border border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                        <span className="px-3 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-accent">
                          {project.id}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveProject(idx)}
                          className="p-2 bg-slate-950 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded border border-slate-850 hover:border-rose-500/20 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Project Title</label>
                          <input
                            type="text"
                            value={project.title}
                            onChange={(e) => handleProjectFieldChange(idx, "title", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Category Tag</label>
                          <select
                            value={project.category}
                            onChange={(e) => handleProjectFieldChange(idx, "category", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs cursor-pointer"
                          >
                            <option value="Embedded">Embedded</option>
                            <option value="IoT">IoT</option>
                            <option value="Web Dev">Web Dev</option>
                            <option value="AI-ML">AI-ML</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">GitHub Link</label>
                          <input
                            type="text"
                            value={project.github}
                            onChange={(e) => handleProjectFieldChange(idx, "github", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Demo Link (Optional)</label>
                          <input
                            type="text"
                            value={project.demo || ""}
                            onChange={(e) => handleProjectFieldChange(idx, "demo", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                            placeholder="https://..."
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Image Asset Path</label>
                          <input
                            type="text"
                            value={project.image}
                            onChange={(e) => handleProjectFieldChange(idx, "image", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                        <textarea
                          value={project.description}
                          onChange={(e) => handleProjectFieldChange(idx, "description", e.target.value)}
                          rows={2}
                          className="w-full glass-input px-3 py-2 rounded text-xs resize-none"
                        />
                      </div>

                      {/* Tag list edit as comma separated */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Tech Tags (Comma separated)</label>
                        <input
                          type="text"
                          value={project.tags.join(", ")}
                          onChange={(e) =>
                            handleProjectFieldChange(
                              idx,
                              "tags",
                              e.target.value.split(",").map((s: string) => s.trim())
                            )
                          }
                          className="w-full glass-input px-3 py-2 rounded text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: WORK EXPERIENCE */}
            {activeTab === "experience" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <h3 className="text-xl font-bold text-white">Experience Timeline</h3>
                  <button
                    type="button"
                    onClick={handleAddExp}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-slate-900 border border-slate-800 text-accent hover:text-white rounded-lg text-sm transition cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Add Experience</span>
                  </button>
                </div>

                <div className="space-y-8">
                  {data.experience.map((exp, expIdx) => (
                    <div key={exp.id} className="p-6 rounded-xl bg-slate-900/40 border border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                        <span className="px-3 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-accent">
                          {exp.id}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveExp(expIdx)}
                          className="p-2 bg-slate-950 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded border border-slate-850 hover:border-rose-500/20 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Company Name</label>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => handleExpFieldChange(expIdx, "company", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Job Role Title</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => handleExpFieldChange(expIdx, "role", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Dates Range</label>
                          <input
                            type="text"
                            value={exp.dates}
                            onChange={(e) => handleExpFieldChange(expIdx, "dates", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                      </div>

                      {/* Outcomes bullet list update */}
                      <div className="space-y-3 pt-3 border-t border-white/5">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Bullets Outcomes</label>
                          <button
                            type="button"
                            onClick={() => handleAddExpOutcome(expIdx)}
                            className="flex items-center space-x-1 px-2 py-1 bg-slate-950 hover:bg-slate-900 text-accent hover:text-white rounded border border-slate-800 text-[10px] cursor-pointer"
                          >
                            <Plus size={10} />
                            <span>Add bullet</span>
                          </button>
                        </div>

                        <div className="space-y-2">
                          {exp.outcomes.map((bullet, bulletIdx) => (
                            <div key={bulletIdx} className="flex items-center space-x-2">
                              <input
                                type="text"
                                value={bullet}
                                onChange={(e) => handleExpOutcomeChange(expIdx, bulletIdx, e.target.value)}
                                className="w-full glass-input px-3 py-2 rounded text-xs"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveExpOutcome(expIdx, bulletIdx)}
                                className="p-2 rounded bg-slate-950 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 border border-slate-850 hover:border-rose-500/20 cursor-pointer"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: EDUCATION TIMELINE */}
            {activeTab === "education" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <h3 className="text-xl font-bold text-white">Education History</h3>
                  <button
                    type="button"
                    onClick={handleAddEdu}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-slate-900 border border-slate-800 text-accent hover:text-white rounded-lg text-sm transition cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Add Milestone</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {data.education.map((edu, idx) => (
                    <div key={idx} className="p-6 rounded-xl bg-slate-900/40 border border-white/5 space-y-4">
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleRemoveEdu(idx)}
                          className="p-2 bg-slate-950 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded border border-slate-850 hover:border-rose-500/20 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Degree/Course Name</label>
                          <input
                            type="text"
                            value={edu.course}
                            onChange={(e) => handleEduFieldChange(idx, "course", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Institution / School</label>
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) => handleEduFieldChange(idx, "institution", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Passing Year</label>
                          <input
                            type="text"
                            value={edu.year}
                            onChange={(e) => handleEduFieldChange(idx, "year", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Grade / CGPA</label>
                          <input
                            type="text"
                            value={edu.grade}
                            onChange={(e) => handleEduFieldChange(idx, "grade", e.target.value)}
                            className="w-full glass-input px-3 py-2 rounded text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </main>
  );
}
