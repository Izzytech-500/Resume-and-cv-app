import { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

interface Props {
  data: ResumeData;
}

const ClassicTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills } = data;

  return (
    <div className="w-full max-w-[21cm] mx-auto bg-card p-8 font-body text-card-foreground" style={{ minHeight: '29.7cm' }}>
      {/* Header */}
      <div className="text-center border-b-2 border-primary pb-6 mb-6">
        <h1 className="text-3xl font-display font-bold text-primary tracking-wide">{personal.fullName}</h1>
        <p className="text-lg text-muted-foreground mt-1 font-body">{personal.title}</p>
        <div className="flex items-center justify-center gap-4 mt-3 text-xs text-muted-foreground flex-wrap">
          {personal.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{personal.email}</span>}
          {personal.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{personal.phone}</span>}
          {personal.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{personal.location}</span>}
          {personal.website && <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{personal.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {personal.summary && (
        <section className="mb-6">
          <h2 className="text-sm font-display font-semibold text-primary uppercase tracking-widest mb-2">Professional Summary</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{personal.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-display font-semibold text-primary uppercase tracking-widest mb-3">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-sm">{exp.position}</h3>
                  <span className="text-xs text-muted-foreground">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <p className="text-sm text-accent font-medium">{exp.company}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-display font-semibold text-primary uppercase tracking-widest mb-3">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline">
              <div>
                <h3 className="font-semibold text-sm">{edu.degree} in {edu.field}</h3>
                <p className="text-sm text-muted-foreground">{edu.institution}</p>
              </div>
              <span className="text-xs text-muted-foreground">{edu.startDate} — {edu.endDate}</span>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="text-sm font-display font-semibold text-primary uppercase tracking-widest mb-2">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">{skill}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ClassicTemplate;
