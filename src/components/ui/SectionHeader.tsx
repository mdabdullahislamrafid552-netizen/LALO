import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeader({ eyebrow, title, description, className, centered = false }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4", centered && "items-center text-center", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="flex items-center gap-4"
      >
        <div className="h-[2px] w-12 bg-brand-red" />
        <span className="font-heading tracking-[0.2em] text-brand-red uppercase text-sm">{eyebrow}</span>
        {centered && <div className="h-[2px] w-12 bg-brand-red" />}
      </motion.div>
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-5xl font-heading uppercase text-white"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="text-text-muted text-lg max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
