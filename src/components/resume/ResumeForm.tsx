import { ResumeData, WorkExperience, Education } from '@/types/resume';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Plus, Trash2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface Props {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const ResumeForm = ({ data, onChange }: Props) => {
  const updatePersonal = (field: string, value: string) => {
    onChange({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    onChange({
      ...data,
      experience: data.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  const addExperience = () => {
    const newExp: WorkExperience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter((e) => e.id !== id) });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
    };
    onChange({ ...data, education: [...data.education, newEdu] });
  };

  const removeEducation = (id: string) => {
    onChange({ ...data, education: data.education.filter((e) => e.id !== id) });
  };

  const updateEducation = (id: string, field: string, value: string) => {
    onChange({
      ...data,
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    });
  };

  const updateSkills = (value: string) => {
    onChange({ ...data, skills: value.split(',').map((s) => s.trim()).filter(Boolean) });
  };

  return (
    <div className="space-y-2 font-body">
      <Accordion type="multiple" defaultValue={['personal', 'experience', 'education', 'skills']} className="space-y-2">
        {/* Personal */}
        <AccordionItem value="personal" className="border rounded-lg px-4">
          <AccordionTrigger className="text-sm font-display font-semibold">Personal Info</AccordionTrigger>
          <AccordionContent className="space-y-3 pb-4">
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs">Full Name</Label><Input value={data.personal.fullName} onChange={(e) => updatePersonal('fullName', e.target.value)} /></div>
              <div><Label className="text-xs">Title</Label><Input value={data.personal.title} onChange={(e) => updatePersonal('title', e.target.value)} /></div>
              <div><Label className="text-xs">Email</Label><Input value={data.personal.email} onChange={(e) => updatePersonal('email', e.target.value)} /></div>
              <div><Label className="text-xs">Phone</Label><Input value={data.personal.phone} onChange={(e) => updatePersonal('phone', e.target.value)} /></div>
              <div><Label className="text-xs">Location</Label><Input value={data.personal.location} onChange={(e) => updatePersonal('location', e.target.value)} /></div>
              <div><Label className="text-xs">Website</Label><Input value={data.personal.website} onChange={(e) => updatePersonal('website', e.target.value)} /></div>
            </div>
            <div><Label className="text-xs">Summary</Label><Textarea value={data.personal.summary} onChange={(e) => updatePersonal('summary', e.target.value)} rows={3} /></div>
          </AccordionContent>
        </AccordionItem>

        {/* Experience */}
        <AccordionItem value="experience" className="border rounded-lg px-4">
          <AccordionTrigger className="text-sm font-display font-semibold">Experience</AccordionTrigger>
          <AccordionContent className="space-y-4 pb-4">
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-3 border rounded-md space-y-2 relative">
                <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                <div className="grid grid-cols-2 gap-2">
                  <div><Label className="text-xs">Position</Label><Input value={exp.position} onChange={(e) => updateExperience(exp.id, 'position', e.target.value)} /></div>
                  <div><Label className="text-xs">Company</Label><Input value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} /></div>
                  <div><Label className="text-xs">Start Date</Label><Input value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} placeholder="YYYY-MM" /></div>
                  <div><Label className="text-xs">End Date</Label><Input value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} placeholder="YYYY-MM" disabled={exp.current} /></div>
                </div>
                <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={exp.current} onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)} /> Currently working here</label>
                <div><Label className="text-xs">Description</Label><Textarea value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} rows={2} /></div>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addExperience} className="w-full"><Plus className="w-4 h-4 mr-1" />Add Experience</Button>
          </AccordionContent>
        </AccordionItem>

        {/* Education */}
        <AccordionItem value="education" className="border rounded-lg px-4">
          <AccordionTrigger className="text-sm font-display font-semibold">Education</AccordionTrigger>
          <AccordionContent className="space-y-4 pb-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="p-3 border rounded-md space-y-2 relative">
                <button onClick={() => removeEducation(edu.id)} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                <div className="grid grid-cols-2 gap-2">
                  <div><Label className="text-xs">Institution</Label><Input value={edu.institution} onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)} /></div>
                  <div><Label className="text-xs">Degree</Label><Input value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} /></div>
                  <div><Label className="text-xs">Field</Label><Input value={edu.field} onChange={(e) => updateEducation(edu.id, 'field', e.target.value)} /></div>
                  <div className="grid grid-cols-2 gap-2">
                    <div><Label className="text-xs">Start</Label><Input value={edu.startDate} onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)} /></div>
                    <div><Label className="text-xs">End</Label><Input value={edu.endDate} onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)} /></div>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addEducation} className="w-full"><Plus className="w-4 h-4 mr-1" />Add Education</Button>
          </AccordionContent>
        </AccordionItem>

        {/* Skills */}
        <AccordionItem value="skills" className="border rounded-lg px-4">
          <AccordionTrigger className="text-sm font-display font-semibold">Skills</AccordionTrigger>
          <AccordionContent className="pb-4">
            <Label className="text-xs">Skills (comma-separated)</Label>
            <Textarea value={data.skills.join(', ')} onChange={(e) => updateSkills(e.target.value)} rows={2} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default ResumeForm;
