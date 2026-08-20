import React from 'react';
import { ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

export const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResumeDownload = () => {
    window.open(profileData.socialLinks.resume, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="hero" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="md:col-span-8 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-semibold mb-4">
                AI/ML Engineer • Cloud & DevOps
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-[1.1]">
                {profileData.headline}
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-300 mt-2">
                {profileData.tagline}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {profileData.bio}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={scrollToProjects}
                className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-sm"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleResumeDownload}
                className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-indigo-500 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all"
              >
                <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Icons Below Buttons */}
            <div className="flex items-center space-x-4 pt-4 border-t border-slate-200 dark:border-slate-800 w-fit">
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs font-mono text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs font-mono text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <a
                href={profileData.socialLinks.email}
                className="flex items-center space-x-1.5 text-xs font-mono text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>

          </div>

          {/* Right Optional Clean Abstract Card */}
          <div className="hidden md:block md:col-span-4">
            <div className="card-clean p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="font-mono text-xs font-bold text-slate-500">CURRENT_STATUS</span>
                <span className="flex items-center space-x-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>AVAILABLE</span>
                </span>
              </div>

              <div className="space-y-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block">ROLE:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">AI/ML & Software Dev</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block">EDUCATION:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">B.Tech AIML (2023–2027)</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block">LOCATION:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Tirupati, AP, India</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
