import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { siteConfig } from '../../data/config';
import { Phone } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Extra darkening for text legibility */}
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          src="/clients/lalos-detailing/hero/hero-machine-polishing.webp"
          alt="Machine polishing a vehicle"
          className="w-full h-full object-cover object-center lg:object-right"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[2px] w-12 bg-brand-red" />
            <span className="font-heading tracking-[0.2em] text-brand-red uppercase text-sm font-semibold">
              Mobile Auto Detailing &middot; Fort Worth, TX
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading uppercase text-white leading-[1.1] mb-8"
          >
            Bring Back <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">the Shine.</span><br />
            <span className="text-brand-red">We Come to You.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12 leading-relaxed"
          >
            Professional interior and exterior detailing, deep cleaning, engine-bay care, headlight restoration, and polishing—delivered directly to your location in Fort Worth and surrounding areas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <Button asChild size="lg" className="w-full sm:w-auto shadow-[0_0_20px_rgba(227,27,35,0.2)]">
              <a href="#booking">Book Your Mobile Detail</a>
            </Button>
            <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto group">
              <a href={siteConfig.phoneLink} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface border border-border-light flex items-center justify-center group-hover:border-brand-red transition-colors">
                  <Phone size={18} className="text-brand-red" />
                </div>
                <span>Call or Text {siteConfig.phone}</span>
              </a>
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 flex items-center gap-4 text-xs font-heading tracking-[0.3em] text-text-muted uppercase"
          >
            <span>Interior</span>
            <span className="text-brand-red">&bull;</span>
            <span>Exterior</span>
            <span className="text-brand-red">&bull;</span>
            <span>Restore</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
