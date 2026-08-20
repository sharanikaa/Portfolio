import React from 'react';
import { profileData } from '../data/profile';
import { MapPin, GraduationCap, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-8">
          About Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Short Professional Introduction */}
          <div className="md:col-span-7 space-y-4">
            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              Aspiring AI/ML Engineer with a strong foundation in machine learning, software development, and cloud computing. Experienced in developing intelligent applications, deploying ML models, and building scalable software solutions using Python, Flask, and AWS.
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Passionate about solving real-world problems through data-driven systems and modern software engineering practices. I work across the stack from model training and evaluation to containerized microservices and cloud deployments.
            </p>
          </div>

          {/* Right Column: Small Information Card */}
          <div className="md:col-span-5">
            <div className="card-clean p-6 space-y-4">
              <h3 className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                ACADEMIC & LOCATION SUMMARY
              </h3>

              <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                <div className="pt-2 flex items-start space-x-3">
                  <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                      {profileData.education.degree}
                    </span>
                    <span className="text-xs text-slate-500 block">
                      {profileData.education.institution} ({profileData.education.duration})
                    </span>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span className="text-slate-600 dark:text-slate-400">Academic Score:</span>
                  </div>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    CGPA {profileData.education.cgpa}
                  </span>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span className="text-slate-600 dark:text-slate-400">Location:</span>
                  </div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {profileData.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
