import { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

interface Props {
  data: ResumeData;
}

const ModernTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills } = data;

  return (
    <div className="w-full max-w-[21cm] mx-auto font-body text-card-foreground flex" style={{ minHeight: '29.7cm' }}>
      {/* Sidebar */}
      <div className="w-1/3 bg-primary text-primary-foreground p-6">
        <div className="mb-8">
          <div className="w-20 h-20 rounded-full bg-secondary/20 mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl font-display font-bold">
              {personal.fullName.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <h1 className="text-xl font-display font-bold text-center">{personal.fullName}</h1>
          <p className="text-sm text-center opacity-80 mt-1">{personal.title}</p>
        </div>

        <div className="space-y-3 text-xs mb-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest opacity-60 mb-2">Contact</h3>
          {personal.email && <div className="flex items-center gap-2"><Mail className="w-3 h-3 shrink-0" /><span className="break-all">{personal.email}</span></div>}
          {personal.phone && <div className="flex items-center gap-2"><Phone className="w-3 h-3 shrink-0" />{personal.phone}</div>}
          {personal.location && <div className="flex items-center gap-2"><MapPin className="w-3 h-3 shrink-0" />{personal.location}</div>}
          {personal.website && <div className="flex items-center gap-2"><Globe className="w-3 h-3 shrink-0" />{personal.website}</div>}
        </div>

        {skills.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest opacity-60 mb-3">Skills</h3>
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill} className="text-xs py-1 px-2 rounded bg-primary-foreground/10">{skill}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-card p-6">
        {personal.summary && (
          <section className="mb-6">
            <h2 className="text-sm font-display font-bold text-primary uppercase tracking-widest border-b border-border pb-1 mb-3">About</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{personal.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-display font-bold text-primary uppercase tracking-widest border-b border-border pb-1 mb-3">Experience</h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-secondary">
                  <h3 className="font-semibold text-sm">{exp.position}</h3>
                  <p className="text-xs font-medium text-secondary">{exp.company}</p>
                  <p className="text-xs text-muted-foreground">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-sm font-display font-bold text-primary uppercase tracking-widest border-b border-border pb-1 mb-3">Education</h2>
            {education.map((edu) => (
              <div key={edu.id} className="pl-4 border-l-2 border-secondary">
                <h3 className="font-semibold text-sm">{edu.degree} in {edu.field}</h3>
                <p className="text-xs text-muted-foreground">{edu.institution} · {edu.startDate} — {edu.endDate}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
