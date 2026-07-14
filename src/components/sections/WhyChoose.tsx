import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  "Mobile service delivered to your location",
  "Comprehensive interior and exterior options",
  "Careful, specialized engine-bay detailing",
  "Multiple restoration services available",
  "Tailored service options for all vehicle sizes",
  "Direct call or text communication",
  "Convenient payment options (Cash, Zelle, Cash App)"
];

export function WhyChoose() {
  return (
    <section className="py-24 bg-surface-charcoal border-y border-border-light relative overflow-hidden">
      {/* Subtle Background Textures */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-red/5 via-background/0 to-background/0 pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-border-light aspect-square md:aspect-auto md:h-[600px]"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
              <img 
                src="/clients/lalos-detailing/hero/hero-machine-polishing.webp" 
                alt="Detailing expertise"
                className="w-full h-full object-cover object-left relative z-0"
              />
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <SectionHeader 
              eyebrow="Why Choose Lalo's"
              title="Detailing Built Around Convenience and Care."
              className="mb-10"
            />

            <ul className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 text-gray-300"
                >
                  <CheckCircle2 size={24} className="text-brand-red flex-shrink-0 mt-0.5" />
                  <span className="text-lg leading-relaxed">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
