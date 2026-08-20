import React from 'react';
import { projectsData } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';
import { ExternalLink, Github } from 'lucide-react';

/* ─────────────────────────────────────────────
   PROJECT DETAIL MODAL
───────────────────────────────────────────── */
const ProjectModal: React.FC<{ project: ProjectItem; onClose: () => void }> = ({ project, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex items-start justify-between rounded-t-2xl z-10">
          <div>
            <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
              {project.category}
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
              {project.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors ml-4 flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-7">

          {/* Result badge */}
          {project.result && (
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold">
              {project.result}
            </div>
          )}

          {/* Overview */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Overview</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{project.description}</p>
          </div>

          {/* Architecture / Engineering */}
          {project.architecture && (
            <div>
              <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                {project.id === 'matern-ai' ? 'Engineering' : 'Architecture'}
              </h3>

              {project.id === 'matern-ai' ? (
                <ul className="space-y-1.5">
                  {project.architecture.map((step, i) => (
                    <li key={i} className="flex items-center space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <ChevronRight className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-start space-y-1">
                  {project.architecture.map((step, i) => (
                    <React.Fragment key={i}>
                      <div className="px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 font-mono">
                        {step}
                      </div>
                      {i < project.architecture!.length - 1 && (
                        <div className="ml-4 text-slate-300 dark:text-slate-600 text-lg leading-none">↓</div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* Serverless architecture highlight for project 03 */}
              {project.id === 'job-application-serverless' && (
                <div className="mt-4 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
                  <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider mb-1">Serverless Architecture</p>
                  <p className="text-xs text-indigo-600 dark:text-indigo-300 font-mono mb-2">S3 → API Gateway → Lambda → DynamoDB &nbsp;|&nbsp; Lambda → S3</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Separating the frontend, API layer, compute, database, and file storage creates a scalable serverless architecture without requiring traditional server infrastructure.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Features */}
          {project.features && (
            <div>
              <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Features</h3>
              <ul className="space-y-1.5">
                {project.features.map((f, i) => (
                  <li key={i} className="flex items-start space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Deployment */}
          {project.deployment && (
            <div>
              <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Deployment</h3>
              <ol className="space-y-2">
                {project.deployment.map((step, i) => (
                  <li key={i} className="flex items-start space-x-3 text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-1.5 py-0.5 rounded mt-0.5 flex-shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Technologies */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs font-medium border border-slate-200 dark:border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white font-semibold text-xs transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            )}
            {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   PROJECT CARD
───────────────────────────────────────────── */
const ProjectCard: React.FC<{ project: ProjectItem }> = ({ project }) => {
  return (
    <div className="card-clean p-7 flex flex-col justify-between group hover:-translate-y-1 transition-all duration-200 h-full">
      <div className="flex-1">
        {/* Top row: number + result badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-1 rounded border border-indigo-200 dark:border-indigo-800">
              {project.number}
            </span>
            <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {project.category}
            </span>
          </div>
          {project.result && (
            <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded border border-emerald-200 dark:border-emerald-800 ml-2 text-right">
              {project.result}
            </span>
          )}
        </div>

        {/* Title + subtitle */}
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
          {project.title}
        </h3>
        <p className="text-xs font-semibold font-mono text-slate-500 dark:text-slate-400 mt-1">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-3 mb-5">
          {project.description}
        </p>

        {/* Technology tags — max 5 shown, rest collapsed */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 6).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[11px] font-medium"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 font-mono text-[11px]">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-2">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 font-semibold text-xs transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        )}

        {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   MAIN SECTION
───────────────────────────────────────────── */
export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-10">
          <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
            Selected Work
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Featured Projects
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl">
            A selection of systems I've designed, built, and deployed across AI, cloud, and software engineering.
          </p>
        </div>

        {/* Project grid: 3 equal columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
