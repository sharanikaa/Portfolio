import React from 'react';
import { profileData } from '../data/profile';
import { Github, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090A0F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="text-center sm:text-left">
          <span className="font-extrabold text-base text-slate-900 dark:text-slate-100 block">
            {profileData.name}
          </span>
          <span className="font-mono text-xs text-slate-500 block mt-0.5">
            AI/ML Engineer • Cloud • Software Development
          </span>
        </div>

        <div className="flex items-center space-x-4 text-slate-500 dark:text-slate-400">
          <a
            href={profileData.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profileData.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profileData.socialLinks.email}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <div className="font-mono text-xs text-slate-400">
          © {new Date().getFullYear()} {profileData.name}
        </div>

      </div>
    </footer>
  );
};
