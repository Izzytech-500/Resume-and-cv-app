import { TemplateName } from '@/types/resume';
import { motion } from 'framer-motion';
import { FileText, Layout, Minus } from 'lucide-react';

interface Props {
  selected: TemplateName;
  onSelect: (template: TemplateName) => void;
}

const templates: { name: TemplateName; label: string; icon: React.ElementType; desc: string }[] = [
  { name: 'classic', label: 'Classic', icon: FileText, desc: 'Traditional & professional' },
  { name: 'modern', label: 'Modern', icon: Layout, desc: 'Sidebar layout with color' },
  { name: 'minimal', label: 'Minimal', icon: Minus, desc: 'Clean & typographic' },
];

const TemplateSelector = ({ selected, onSelect }: Props) => (
  <div className="flex gap-2">
    {templates.map((t) => (
      <motion.button
        key={t.name}
        onClick={() => onSelect(t.name)}
        className={`flex-1 p-3 rounded-lg border text-left transition-colors ${
          selected === t.name ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/30'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <t.icon className={`w-5 h-5 mb-1 ${selected === t.name ? 'text-primary' : 'text-muted-foreground'}`} />
        <p className="text-sm font-semibold">{t.label}</p>
        <p className="text-xs text-muted-foreground">{t.desc}</p>
      </motion.button>
    ))}
  </div>
);

export default TemplateSelector;
