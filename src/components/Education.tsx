import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/leadership';
import { GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-20 z-10 border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-10">
          <span className="font-mono text-xs text-cyan-400 font-semibold tracking-wider uppercase bg-cyan-500/10 px-3 py-1 rounded-md border border-cyan-500/20">
            08 // ACADEMIC_BACKGROUND
          </span>
          <div className="h-px bg-slate-800 flex-1" />
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 rounded-3xl border border-slate-800/80 light:border-slate-300 relative overflow-hidden glass-panel-hover"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6 mb-6">
              <div className="flex items-start space-x-4">
                <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-100 light:text-slate-900">
                    {educationData.institution}
                  </h3>
                  <p className="text-base font-semibold text-cyan-300 light:text-cyan-600 mt-0.5">
                    {educationData.degree}
                  </p>
                  <p className="text-xs font-mono text-slate-400 mt-1 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{educationData.location}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:items-end space-y-2">
                <div className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-mono font-extrabold text-xl shadow-glow-cyan">
                  CGPA: {educationData.cgpa}
                </div>
                <span className="font-mono text-xs text-slate-400 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{educationData.duration}</span>
                </span>
              </div>
            </div>

            {/* Core Coursework Tags */}
            <div>
              <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                CORE ALIGNED COURSEWORK:
              </span>
              <div className="flex flex-wrap gap-2">
                {educationData.keyCoursework.map((course, cIdx) => (
                  <span
                    key={cIdx}
                    className="px-3 py-1.5 rounded-lg bg-slate-900/80 light:bg-slate-100 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 font-mono text-xs font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};
