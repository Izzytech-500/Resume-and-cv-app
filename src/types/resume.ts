export interface ResumeData {
  personal: {
    fullName: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    summary: string;
  };
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export type TemplateName = 'classic' | 'modern' | 'minimal';

export const defaultResumeData: ResumeData = {
  personal: {
    fullName: 'Alexandra Chen',
    title: 'Senior Product Designer',
    email: 'alex@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    website: 'alexchen.design',
    summary: 'Award-winning product designer with 8+ years of experience crafting intuitive digital experiences for startups and Fortune 500 companies. Passionate about design systems, accessibility, and user research.',
  },
  experience: [
    {
      id: '1',
      company: 'TechCorp Inc.',
      position: 'Senior Product Designer',
      startDate: '2021-03',
      endDate: '',
      current: true,
      description: 'Led redesign of the core product, increasing user engagement by 40%. Established a comprehensive design system adopted across 5 product teams.',
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Product Designer',
      startDate: '2018-06',
      endDate: '2021-02',
      current: false,
      description: 'Designed the mobile app from 0 to 1, achieving 4.8★ App Store rating. Conducted 50+ user interviews to inform product decisions.',
    },
  ],
  education: [
    {
      id: '1',
      institution: 'Stanford University',
      degree: 'Master of Fine Arts',
      field: 'Design',
      startDate: '2016',
      endDate: '2018',
    },
  ],
  skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'React', 'TypeScript', 'Accessibility', 'Agile'],
};
