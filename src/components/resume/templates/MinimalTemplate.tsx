import { ResumeData } from '@/types/resume';

interface Props {
  data: ResumeData;
}

const MinimalTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills } = data;

  return (
    <div className="w-full max-w-[21cm] mx-auto bg-card p-10 font-body text-card-foreground" style={{ minHeight: '29.7cm' }}>
      {/* Header - minimal */}
      <div className="mb-8">
        <h1 className="text-4xl font-display font-light text-foreground tracking-tight">{personal.fullName}</h1>
        <p className="text-base text-muted-foreground mt-1">{personal.title}</p>
        <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
          {[personal.email, personal.phone, personal.location, personal.website].filter(Boolean).map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* Thin rule */}
      <hr className="border-t border-border mb-6" />

      {personal.summary && (
        <p className="text-sm leading-relaxed text-muted-foreground mb-8 max-w-[60ch]">{personal.summary}</p>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-4">Experience</h2>
          <div className="space-y-5">
            {experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-[140px_1fr] gap-4">
                <div className="text-xs text-muted-foreground pt-0.5">
                  {exp.startDate} —<br />{exp.current ? 'Present' : exp.endDate}
                </div>
                <div>
                  <h3 className="text-sm font-semibold">{exp.position}</h3>
                  <p className="text-sm text-accent">{exp.company}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-4">Education</h2>
          {education.map((edu) => (
            <div key={edu.id} className="grid grid-cols-[140px_1fr] gap-4">
              <span className="text-xs text-muted-foreground">{edu.startDate} — {edu.endDate}</span>
              <div>
                <h3 className="text-sm font-semibold">{edu.degree} in {edu.field}</h3>
                <p className="text-xs text-muted-foreground">{edu.institution}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">Skills</h2>
          <p className="text-sm text-muted-foreground">{skills.join(' · ')}</p>
        </section>
      )}
    </div>
  );
};

export default MinimalTemplate;
