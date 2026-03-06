import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Layout, Minus, ArrowRight, Sparkles, Download, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  { icon: Sparkles, title: 'Multiple Templates', desc: 'Classic, Modern, and Minimal designs to match your style.' },
  { icon: Eye, title: 'Live Preview', desc: 'See changes instantly as you type — no guesswork.' },
  { icon: Download, title: 'Export to PDF', desc: 'Download your polished resume in one click.' },
];

const templates = [
  { name: 'Classic', icon: FileText, color: 'bg-primary/10 text-primary' },
  { name: 'Modern', icon: Layout, color: 'bg-secondary/20 text-secondary-foreground' },
  { name: 'Minimal', icon: Minus, color: 'bg-muted text-muted-foreground' },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ background: 'var(--gradient-hero)' }} />
        <div className="container mx-auto px-4 py-24 md:py-32 relative">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              Professional Resume Builder
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight">
              Craft Your Perfect
              <br />
              <span className="text-primary">Resume</span>
            </h1>
            <p className="text-lg text-muted-foreground mt-6 max-w-xl mx-auto leading-relaxed">
              Choose from beautifully designed templates, fill in your details, and export a polished PDF — all in minutes.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Link to="/builder">
                <Button className="btn-hero text-base px-10 py-6">
                  Start Building <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-display font-bold text-foreground">Choose Your Template</h2>
          <p className="text-muted-foreground mt-2">Three distinct styles to present your best self</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {templates.map((t, i) => (
            <motion.div
              key={t.name}
              className="card-elevated p-8 text-center cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`w-14 h-14 rounded-lg ${t.color} flex items-center justify-center mx-auto mb-4`}>
                <t.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground">{t.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {t.name === 'Classic' && 'Traditional top-down layout'}
                {t.name === 'Modern' && 'Two-column with sidebar'}
                {t.name === 'Minimal' && 'Clean typographic style'}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-display font-bold text-foreground">Ready to Stand Out?</h2>
        <p className="text-muted-foreground mt-2 mb-8">Your next opportunity starts with a great resume.</p>
        <Link to="/builder">
          <Button className="btn-hero text-base px-10 py-6">
            Create Your Resume <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Built with care · Resume Builder © {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default Index;
