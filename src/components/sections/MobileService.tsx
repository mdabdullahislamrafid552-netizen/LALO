import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { Home, Briefcase, Map, Clock } from 'lucide-react';

const features = [
  { icon: Home, text: "Home appointments" },
  { icon: Briefcase, text: "Workplace appointments" },
  { icon: Map, text: "Service-area confirmation" },
  { icon: Clock, text: "Convenient scheduling" },
];

export function MobileService() {
  return (
    <section className="py-24 bg-surface-charcoal border-y border-border-light relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <SectionHeader 
              eyebrow="We Come To You"
              title="Professional Detailing at Your Home or Workplace."
              description="Skip the waiting room. Lalo’s Detailing brings professional vehicle care directly to customers across Fort Worth and surrounding areas."
              className="mb-10"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 bg-background p-4 rounded border border-border-light"
                  >
                    <Icon size={24} className="text-brand-red flex-shrink-0" />
                    <span className="text-gray-200 text-sm font-medium">{feature.text}</span>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Button asChild>
                <a href="#booking">Check My Location</a>
              </Button>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-border-light"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-red/20 to-transparent z-10" />
              <img 
                src="/clients/lalos-detailing/mobile-service/mobile-detailing-setup.webp" 
                alt="Mobile detailing setup"
                className="w-full h-auto object-cover relative z-0"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
