import React from 'react';
import { certificationsData } from '../data/certifications';
import { Cloud, ShieldCheck, Award, Code2, ExternalLink } from 'lucide-react';

export const Certifications: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Cloud: Cloud,
    ShieldCheck: ShieldCheck,
    Award: Award,
    Code2: Code2,
  };

  return (
    <section id="certifications" className="py-16 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-8">
          Certifications
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => {
            const IconComp = iconMap[cert.iconName] || Award;
            return (
              <div key={idx} className="card-clean p-6 flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div>
                    <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                      {cert.issuer}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                    title="Verify Credential"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
