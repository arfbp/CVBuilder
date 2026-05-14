import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../../lib/utils';

export const ResumePreview = React.memo(() => {
  const { previewData } = useResumeStore();
  const { personalInfo, experiences, education, skills, summary, projects, certifications, achievements, sectionVisibility } = previewData;

  const isVisible = (section: keyof typeof sectionVisibility) => sectionVisibility?.[section] !== false;

  return (
    <div id="resume-preview" className="bg-white w-full min-h-[1123px] p-12 mx-auto text-slate-800 font-sans leading-relaxed flex flex-col gap-8 shadow-none">
      {/* Header */}
      <header className="text-center border-b-2 border-slate-900 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2 uppercase">{personalInfo.fullName || "YOUR NAME"}</h1>
        <div className="flex justify-center flex-wrap gap-x-4 text-[10px] font-bold text-slate-500 italic uppercase mb-4">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.location && (personalInfo.email || personalInfo.phone) && <span>•</span>}
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.email && personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.website && <span> • {personalInfo.website}</span>}
        </div>

        {/* Summary moved to header */}
        {isVisible('summary') && summary && (
          <div className="text-[11px] leading-relaxed text-slate-600 prose-resume max-w-2xl mx-auto mt-4 px-4 text-center">
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>
        )}
      </header>

      <div className="space-y-6">

        {/* Experience */}
        {isVisible('experiences') && (
          <section className="space-y-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-slate-100 pb-1 mb-2 text-slate-800">Experience</h2>
            <div className="space-y-4">
              {experiences.length > 0 ? experiences.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <strong className="text-slate-900 text-xs font-bold">{exp.company || 'Company Name'}</strong>
                    <span className="text-slate-400 font-bold italic uppercase text-[9px]">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-slate-600 font-bold text-[10px]">{exp.position}</span>
                    <span className="text-[9px] text-slate-400 uppercase tracking-tighter">{exp.location}</span>
                  </div>
                  <div className="text-[10px] text-slate-600 leading-relaxed whitespace-pre-wrap mt-2">
                    {exp.description}
                  </div>
                </div>
              )) : (
                <p className="text-[10px] italic text-slate-300">Experience details will appear here...</p>
              )}
            </div>
          </section>
        )}

        {/* Projects */}
        {isVisible('projects') && projects && projects.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-slate-100 pb-1 mb-2 text-slate-800">Projects</h2>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <div className="flex items-center gap-2">
                      <strong className="text-slate-900 text-xs font-bold">{proj.name}</strong>
                      {proj.link && <span className="text-[9px] text-blue-500 font-bold">{proj.link}</span>}
                    </div>
                    {proj.startDate && (
                      <span className="text-slate-400 font-bold italic uppercase text-[9px]">{proj.startDate} – {proj.endDate || 'Present'}</span>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {proj.description}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {isVisible('education') && (
          <section className="space-y-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-slate-100 pb-1 mb-2 text-slate-800">Education</h2>
            <div className="space-y-3">
              {education.length > 0 ? education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xs text-slate-900">{edu.school}</h3>
                    <p className="text-[10px] text-slate-600 font-medium">
                      {edu.degree}{edu.field ? ` in ${edu.field}` : ''}
                    </p>
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase italic">
                    {edu.startDate} — {edu.endDate}
                  </div>
                </div>
              )) : (
                <p className="text-[10px] italic text-slate-300">Education details will appear here...</p>
              )}
            </div>
          </section>
        )}

        {/* Certifications */}
        {isVisible('certifications') && certifications && certifications.length > 0 && (
          <section className="gap-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-slate-100 pb-1 mb-2 text-slate-800">Certifications</h2>
            <div className="grid grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-[10px] text-slate-900">{cert.name}</div>
                    <div className="text-[9px] text-slate-500">{cert.issuer}</div>
                    {cert.link && (
                      <div className="flex items-center gap-1 mt-1">
                        <ExternalLink size={8} className="text-blue-500" />
                        <span className="text-[8px] text-blue-500 font-bold truncate max-w-[150px]">{cert.link}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase">{cert.startDate} — {cert.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        {isVisible('achievements') && achievements && achievements.length > 0 && (
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-slate-100 pb-1 mb-2 text-slate-800">Achievements</h2>
            <div className="space-y-2">
              {achievements.map((ach) => (
                <div key={ach.id} className="text-[10px]">
                  <span className="font-bold text-slate-900">{ach.name}</span>
                  {ach.description && <span className="text-slate-600"> — {ach.description}</span>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills - Moved to last */}
        {isVisible('skills') && (
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] border-b border-slate-100 pb-1 mb-2 text-slate-800">Skills</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {skills.length > 0 ? skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-2 text-[10px]">
                  <span className="w-1 h-1 bg-blue-600 rounded-full"></span>
                  <span className="font-bold text-slate-700">{skill.name}</span>
                </div>
              )) : (
                <p className="text-[10px] italic text-slate-300">Skills will appear here...</p>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
});

ResumePreview.displayName = 'ResumePreview';
