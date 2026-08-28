import React from 'react';
import {
  ResumeTemplateId,
  StructuredResumeData,
  ResumeOptimizationResult
} from '../../types';
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  Award,
  BookOpen,
  Briefcase,
  FolderGit2,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface ResumeTemplateProps {
  data: StructuredResumeData;
  templateId: ResumeTemplateId;
  targetRole?: string;
  targetCompany?: string;
  isOptimizedView?: boolean;
  optimizationResult?: ResumeOptimizationResult | null;
  className?: string;
}

export const ResumeTemplateRenderer: React.FC<ResumeTemplateProps> = ({
  data,
  templateId,
  targetRole,
  targetCompany,
  isOptimizedView = false,
  optimizationResult,
  className = ''
}) => {
  // Merge optimized content if in optimized view
  const displaySummary = isOptimizedView && optimizationResult?.optimizedSummary
    ? optimizationResult.optimizedSummary
    : data.summary;

  const displaySkills = isOptimizedView && optimizationResult?.optimizedSkills && optimizationResult.optimizedSkills.length > 0
    ? optimizationResult.optimizedSkills
    : data.skills;

  const displayExperience = isOptimizedView && optimizationResult?.optimizedExperience && optimizationResult.optimizedExperience.length > 0
    ? optimizationResult.optimizedExperience
    : data.experience;

  const displayProjects = isOptimizedView && optimizationResult?.optimizedProjects && optimizationResult.optimizedProjects.length > 0
    ? optimizationResult.optimizedProjects
    : data.projects;

  // Render ATS Classic
  if (templateId === 'ats_classic') {
    return (
      <div id="resume-document-root" className={`bg-white text-slate-900 font-sans p-8 md:p-10 shadow-sm max-w-[800px] mx-auto text-[13px] leading-relaxed border border-slate-200 ${className}`}>
        {/* Header */}
        <header className="text-center pb-4 mb-4 border-b border-slate-300">
          <h1 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">{data.name}</h1>
          <p className="text-sm font-medium text-slate-700 mt-0.5">
            {targetRole || data.headline} {targetCompany ? `• Tailored for ${targetCompany}` : ''}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-2">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>• {data.phone}</span>}
            {data.location && <span>• {data.location}</span>}
            {data.linkedin && <span>• {data.linkedin}</span>}
            {data.websiteOrGithub && <span>• {data.websiteOrGithub}</span>}
          </div>
        </header>

        {/* Summary */}
        {displaySummary && (
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-slate-700 text-justify leading-normal">{displaySummary}</p>
          </section>
        )}

        {/* Technical Skills */}
        {displaySkills.length > 0 && (
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Core Technical Competencies
            </h2>
            <p className="text-slate-700">
              <span className="font-semibold text-slate-900">Keywords & Technologies: </span>
              {displaySkills.join(' • ')}
            </p>
          </section>
        )}

        {/* Experience */}
        {displayExperience.length > 0 && (
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Professional Experience
            </h2>
            <div className="space-y-3">
              {displayExperience.map((exp, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900">{exp.title}</span>
                    <span className="text-xs text-slate-600 font-medium">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-xs text-slate-600 font-medium italic">
                    <span>{exp.company}</span>
                    {exp.location && <span>{exp.location}</span>}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                    {exp.bulletPoints.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {displayProjects.length > 0 && (
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Engineering Projects
            </h2>
            <div className="space-y-3">
              {displayProjects.map((prj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900">{prj.title}</span>
                    {prj.technologies && prj.technologies.length > 0 && (
                      <span className="text-xs text-slate-600 italic">
                        {prj.technologies.join(', ')}
                      </span>
                    )}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                    {prj.bulletPoints.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-2">
              {data.education.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</span>
                    <span className="text-xs text-slate-600 block">{edu.institution}</span>
                  </div>
                  <div className="text-right text-xs text-slate-600">
                    <span>{edu.graduationYear}</span>
                    {edu.gradeGpa && <span className="block font-medium">{edu.gradeGpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {data.certifications && data.certifications.length > 0 && (
          <section className="mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">
              Certifications & Credentials
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-700 text-xs">
              {data.certifications.map((cert, idx) => (
                <li key={idx}>
                  <span className="font-semibold text-slate-900">{cert.title}</span> — {cert.issuer} ({cert.issueDate})
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  // Render Modern Professional
  if (templateId === 'modern_professional') {
    return (
      <div id="resume-document-root" className={`bg-white text-slate-900 font-sans shadow-sm max-w-[800px] mx-auto border border-slate-200 ${className}`}>
        {/* Top Header Accent */}
        <header className="bg-indigo-950 text-white p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">{data.name}</h1>
              <p className="text-indigo-300 text-sm font-medium mt-0.5">{targetRole || data.headline}</p>
            </div>
            <div className="text-xs text-indigo-200 space-y-1 text-left md:text-right">
              {data.email && <div className="flex items-center md:justify-end gap-1.5"><Mail size={12} className="text-indigo-400" /> {data.email}</div>}
              {data.phone && <div className="flex items-center md:justify-end gap-1.5"><Phone size={12} className="text-indigo-400" /> {data.phone}</div>}
              {data.location && <div className="flex items-center md:justify-end gap-1.5"><MapPin size={12} className="text-indigo-400" /> {data.location}</div>}
            </div>
          </div>
        </header>

        {/* 2-Column Body */}
        <div className="grid grid-cols-12 p-6 md:p-8 gap-6">
          {/* Left Column (4 cols) */}
          <div className="col-span-12 md:col-span-4 space-y-5 border-b md:border-b-0 md:border-r border-slate-200 pb-5 md:pb-0 md:pr-4">
            {/* Skills */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-2 flex items-center gap-1.5">
                <Sparkles size={13} className="text-indigo-600" /> Technical Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {displaySkills.map((skill, idx) => (
                  <span key={idx} className="bg-indigo-50 text-indigo-900 border border-indigo-200/60 px-2 py-0.5 rounded text-[11px] font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            {data.education.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-2 flex items-center gap-1.5">
                  <BookOpen size={13} className="text-indigo-600" /> Education
                </h2>
                <div className="space-y-2">
                  {data.education.map((edu, idx) => (
                    <div key={idx} className="text-xs">
                      <div className="font-bold text-slate-900">{edu.degree}</div>
                      <div className="text-slate-600 text-[11px]">{edu.fieldOfStudy}</div>
                      <div className="text-slate-500 text-[11px]">{edu.institution} • {edu.graduationYear}</div>
                      {edu.gradeGpa && <div className="text-indigo-700 font-semibold text-[11px] mt-0.5">{edu.gradeGpa}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {data.certifications && data.certifications.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-2 flex items-center gap-1.5">
                  <Award size={13} className="text-indigo-600" /> Certifications
                </h2>
                <div className="space-y-1.5 text-xs text-slate-700">
                  {data.certifications.map((c, idx) => (
                    <div key={idx} className="text-[11px]">
                      <div className="font-bold text-slate-900">{c.title}</div>
                      <div className="text-slate-500">{c.issuer} ({c.issueDate})</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-1.5">Profiles</h2>
              <div className="space-y-1 text-[11px] text-slate-600">
                {data.linkedin && <div className="flex items-center gap-1"><Linkedin size={11} className="text-indigo-600" /> {data.linkedin}</div>}
                {data.websiteOrGithub && <div className="flex items-center gap-1"><Github size={11} className="text-slate-800" /> {data.websiteOrGithub}</div>}
              </div>
            </div>
          </div>

          {/* Right Column (8 cols) */}
          <div className="col-span-12 md:col-span-8 space-y-5">
            {/* Summary */}
            {displaySummary && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-2">
                  Executive Summary
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed text-justify">{displaySummary}</p>
              </div>
            )}

            {/* Experience */}
            {displayExperience.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-2 flex items-center gap-1.5">
                  <Briefcase size={13} className="text-indigo-600" /> Professional Experience
                </h2>
                <div className="space-y-3">
                  {displayExperience.map((exp, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-900">{exp.title}</span>
                        <span className="text-[11px] text-indigo-800 font-medium bg-indigo-50 px-1.5 py-0.5 rounded">
                          {exp.startDate} – {exp.endDate}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 font-medium">
                        {exp.company} {exp.location ? `• ${exp.location}` : ''}
                      </div>
                      <ul className="list-disc list-outside ml-3.5 space-y-1 text-slate-700 text-xs">
                        {exp.bulletPoints.map((b, bIdx) => (
                          <li key={bIdx} className="leading-snug">{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {displayProjects.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b border-indigo-100 pb-1 mb-2 flex items-center gap-1.5">
                  <FolderGit2 size={13} className="text-indigo-600" /> Engineering Projects
                </h2>
                <div className="space-y-3">
                  {displayProjects.map((prj, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-slate-900">{prj.title}</span>
                        {prj.technologies && prj.technologies.length > 0 && (
                          <span className="text-[10px] text-indigo-700 font-medium">
                            {prj.technologies.slice(0, 4).join(', ')}
                          </span>
                        )}
                      </div>
                      <ul className="list-disc list-outside ml-3.5 space-y-1 text-slate-700 text-xs">
                        {prj.bulletPoints.map((b, bIdx) => (
                          <li key={bIdx} className="leading-snug">{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Render Minimal
  if (templateId === 'minimal') {
    return (
      <div id="resume-document-root" className={`bg-white text-neutral-900 font-sans p-8 md:p-10 shadow-sm max-w-[800px] mx-auto text-[13px] leading-relaxed border border-neutral-200 ${className}`}>
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-3xl font-light tracking-tight text-neutral-950">{data.name}</h1>
          <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 mt-1">{targetRole || data.headline}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500 mt-3 pt-3 border-t border-neutral-200">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>{data.phone}</span>}
            {data.location && <span>{data.location}</span>}
            {data.linkedin && <span>{data.linkedin}</span>}
            {data.websiteOrGithub && <span>{data.websiteOrGithub}</span>}
          </div>
        </header>

        {/* Summary */}
        {displaySummary && (
          <section className="mb-5">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Profile</h2>
            <p className="text-neutral-800 text-xs leading-relaxed">{displaySummary}</p>
          </section>
        )}

        {/* Skills */}
        {displaySkills.length > 0 && (
          <section className="mb-5">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Skills & Tools</h2>
            <p className="text-neutral-800 text-xs leading-relaxed font-mono">
              {displaySkills.join('  /  ')}
            </p>
          </section>
        )}

        {/* Experience */}
        {displayExperience.length > 0 && (
          <section className="mb-5">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">Experience</h2>
            <div className="space-y-4">
              {displayExperience.map((exp, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-neutral-900 text-xs">{exp.title} • <span className="font-normal text-neutral-600">{exp.company}</span></span>
                    <span className="text-[11px] text-neutral-400">{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <ul className="space-y-1 text-neutral-700 text-xs">
                    {exp.bulletPoints.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-neutral-400 font-bold">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {displayProjects.length > 0 && (
          <section className="mb-5">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">Projects</h2>
            <div className="space-y-3">
              {displayProjects.map((prj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-neutral-900 text-xs">{prj.title}</span>
                    {prj.technologies && prj.technologies.length > 0 && (
                      <span className="text-[10px] text-neutral-500 font-mono">
                        [{prj.technologies.slice(0, 3).join(', ')}]
                      </span>
                    )}
                  </div>
                  <ul className="space-y-1 text-neutral-700 text-xs">
                    {prj.bulletPoints.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-neutral-400 font-bold">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section className="mb-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Education</h2>
            <div className="space-y-1.5 text-xs text-neutral-800">
              {data.education.map((edu, idx) => (
                <div key={idx} className="flex justify-between">
                  <span><strong className="font-semibold">{edu.degree}</strong>, {edu.fieldOfStudy} — {edu.institution}</span>
                  <span className="text-neutral-500">{edu.graduationYear}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Render Executive
  return (
    <div id="resume-document-root" className={`bg-white text-slate-900 font-sans shadow-sm max-w-[800px] mx-auto border border-slate-200 ${className}`}>
      {/* Executive Header */}
      <header className="bg-slate-900 text-white p-7">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white uppercase">{data.name}</h1>
            <div className="inline-block bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-semibold px-2.5 py-0.5 rounded mt-1.5">
              {targetRole || data.headline}
            </div>
          </div>
          <div className="text-xs text-slate-300 space-y-1 text-left md:text-right">
            <div>{data.email}</div>
            <div>{data.phone} • {data.location}</div>
            <div className="text-slate-400">{data.linkedin}</div>
          </div>
        </div>
      </header>

      <div className="p-7 md:p-8 space-y-5 text-xs">
        {/* Executive Summary */}
        {displaySummary && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-teal-600 pl-2.5 mb-2">
              Executive Profile
            </h2>
            <p className="text-slate-700 leading-relaxed text-justify">{displaySummary}</p>
          </div>
        )}

        {/* Core Expertise Matrix */}
        {displaySkills.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-teal-600 pl-2.5 mb-2">
              Core Technical Competencies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {displaySkills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-slate-700 bg-slate-50 border border-slate-200/80 px-2 py-1 rounded text-[11px] font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {displayExperience.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-teal-600 pl-2.5 mb-2.5">
              Professional Experience
            </h2>
            <div className="space-y-3.5">
              {displayExperience.map((exp, idx) => (
                <div key={idx} className="space-y-1 bg-slate-50/50 p-2.5 rounded border border-slate-100">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-xs">{exp.title}</span>
                    <span className="text-[11px] text-slate-500 font-medium">{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <div className="text-[11px] text-teal-800 font-semibold">{exp.company} • {exp.location}</div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs mt-1">
                    {exp.bulletPoints.map((b, bIdx) => (
                      <li key={bIdx} className="leading-snug">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {displayProjects.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-teal-600 pl-2.5 mb-2.5">
              Key Engineering Projects
            </h2>
            <div className="space-y-3">
              {displayProjects.map((prj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-xs">{prj.title}</span>
                    {prj.technologies && prj.technologies.length > 0 && (
                      <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-medium">
                        {prj.technologies.join(', ')}
                      </span>
                    )}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-700 text-xs">
                    {prj.bulletPoints.map((b, bIdx) => (
                      <li key={bIdx} className="leading-snug">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education & Credentials */}
        {data.education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-l-4 border-teal-600 pl-2.5 mb-2">
              Education & Qualifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              {data.education.map((edu, idx) => (
                <div key={idx} className="bg-slate-50 p-2 rounded border border-slate-200/70">
                  <div className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</div>
                  <div className="text-slate-600 text-[11px]">{edu.institution} • {edu.graduationYear}</div>
                  {edu.gradeGpa && <div className="text-teal-700 font-semibold text-[11px]">{edu.gradeGpa}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
