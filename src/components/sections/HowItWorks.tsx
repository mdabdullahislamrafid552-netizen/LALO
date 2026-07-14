import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';

const steps = [
  {
    num: "01",
    title: "Choose Your Service",
    description: "Select the detailing package or service your vehicle needs."
  },
  {
    num: "02",
    title: "Send Vehicle Details",
    description: "Share the make, model, condition, location, and preferred appointment time."
  },
  {
    num: "03",
    title: "Confirm Your Appointment",
    description: "Lalo’s Detailing confirms service availability, pricing, and location."
  },
  {
    num: "04",
    title: "We Come to You",
    description: "The mobile-detailing service arrives and completes the scheduled work."
  }
];

export function HowItWorks() {
  return (
    <section id="process" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader 
          eyebrow="How It Works"
          title="Simple and Convenient Process."
          centered
          className="mb-20"
        />

        <div className="relative">
          {/* Horizontal Line for Desktop */}
          <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-border-light z-0" />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex flex-col items-center text-center relative"
              >
                {/* Mobile vertical line connector */}
                {index !== steps.length - 1 && (
                  <div className="lg:hidden absolute top-14 left-1/2 -ml-[0.5px] w-[1px] h-full bg-border-light -z-10" />
                )}
                
                <div className="w-14 h-14 rounded-full bg-surface-charcoal border-2 border-brand-red flex items-center justify-center text-white font-heading text-xl mb-6 shadow-[0_0_15px_rgba(227,27,35,0.3)]">
                  {step.num}
                </div>
                
                <h3 className="text-xl font-heading uppercase text-white mb-3">
                  {step.title}
                </h3>
                
                <p className="text-text-muted text-sm leading-relaxed max-w-[250px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
