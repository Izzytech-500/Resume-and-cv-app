import { useState, useRef } from 'react';
import { ResumeData, TemplateName, defaultResumeData } from '@/types/resume';
import ResumeForm from '@/components/resume/ResumeForm';
import TemplateSelector from '@/components/resume/TemplateSelector';
import ClassicTemplate from '@/components/resume/templates/ClassicTemplate';
import ModernTemplate from '@/components/resume/templates/ModernTemplate';
import MinimalTemplate from '@/components/resume/templates/MinimalTemplate';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollArea } from '@/components/ui/scroll-area';

const templateComponents: Record<TemplateName, React.FC<{ data: ResumeData }>> = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
};

const ResumeBuilder = () => {
  const [data, setData] = useState<ResumeData>(defaultResumeData);
  const [template, setTemplate] = useState<TemplateName>('classic');
  const previewRef = useRef<HTMLDivElement>(null);

  const TemplateComponent = templateComponents[template];

  const handlePrint = () => {
    const printContent = previewRef.current;
    if (!printContent) return;
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`
      <html><head><title>Resume</title>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Source Sans 3', sans-serif; }
        h1,h2,h3,h4,h5,h6 { font-family: 'Playfair Display', serif; }
        @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
      </style></head><body>
      ${printContent.innerHTML}
      </body></html>
    `);
    win.document.close();
    setTimeout(() => { win.print(); win.close(); }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="h-14 border-b border-border flex items-center justify-between px-4 bg-card">
        <div className="flex items-center gap-3">
          <Link to="/"><Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-1" />Back</Button></Link>
          <h1 className="text-lg font-display font-semibold text-foreground">Resume Builder</h1>
        </div>
        <Button onClick={handlePrint} size="sm" className="btn-hero"><Download className="w-4 h-4 mr-1" />Export PDF</Button>
      </header>

      <div className="flex h-[calc(100vh-3.5rem)]">
        {/* Left Panel - Form */}
        <ScrollArea className="w-[420px] border-r border-border shrink-0">
          <div className="p-4 space-y-4">
            <TemplateSelector selected={template} onSelect={setTemplate} />
            <ResumeForm data={data} onChange={setData} />
          </div>
        </ScrollArea>

        {/* Right Panel - Preview */}
        <div className="flex-1 bg-muted/50 overflow-auto p-8 flex justify-center">
          <div ref={previewRef} className="shadow-xl" style={{ transform: 'scale(0.75)', transformOrigin: 'top center' }}>
            <TemplateComponent data={data} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
