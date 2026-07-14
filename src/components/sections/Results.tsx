import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';

export function Results() {
  return (
    <section id="results" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
          <SectionHeader 
            eyebrow="Real Results"
            title="The Difference Is in the Details."
            className="max-w-2xl"
          />
          <Button asChild variant="outline">
            <a href="#booking">Get Results Like These</a>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Main Before/After Showcase */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative w-full aspect-video rounded-xl overflow-hidden border border-border-light group"
          >
            <img 
              src="/clients/lalos-detailing/before-after/exterior-before-after.webp" 
              alt="Exterior Detailing Before and After Comparison"
              className="w-full h-full object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
            />
            {/* Overlay Labels */}
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur px-4 py-2 text-white font-heading tracking-widest uppercase text-sm border border-white/20">
              Before
            </div>
            <div className="absolute top-4 right-4 bg-brand-red/90 backdrop-blur px-4 py-2 text-white font-heading tracking-widest uppercase text-sm border border-brand-red">
              After
            </div>
          </motion.div>

          {/* Secondary Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Interior Transformation",
                img: "/clients/lalos-detailing/services/interior-detailing.webp"
              },
              {
                title: "Engine Bay Restoration",
                img: "/clients/lalos-detailing/services/engine-bay-detailing.webp"
              },
              {
                title: "Headlight Correction",
                img: "/clients/lalos-detailing/services/headlight-restoration.webp"
              }
            ].map((result, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="relative h-64 rounded-xl overflow-hidden border border-border-light group"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
                <img 
                  src={result.img} 
                  alt={result.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                  <h3 className="text-white font-heading tracking-wide uppercase text-lg">
                    {result.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
