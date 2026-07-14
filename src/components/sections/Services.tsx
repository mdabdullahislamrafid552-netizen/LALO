import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Droplets, Car, Sparkles, Settings, Lightbulb, SprayCan, Shield, Truck } from 'lucide-react';

const services = [
  {
    title: "Interior Detailing",
    description: "Thorough cleaning of seats, carpets, mats, plastics, windows, and interior surfaces.",
    icon: Car,
    image: "/clients/lalos-detailing/services/interior-detailing.webp"
  },
  {
    title: "Exterior Detailing",
    description: "Professional wash and exterior care designed to restore a clean, polished finish.",
    icon: Droplets,
    image: "/clients/lalos-detailing/services/exterior-detailing.webp"
  },
  {
    title: "Deep Cleaning & Extraction",
    description: "Deep treatment for carpets, fabric seats, stains, buildup, and interior contamination.",
    icon: Sparkles,
    image: "/clients/lalos-detailing/gallery/detailed-sports-car.webp"
  },
  {
    title: "Engine-Bay Detailing",
    description: "Careful cleaning methods designed to improve appearance while protecting sensitive components.",
    icon: Settings,
    image: "/clients/lalos-detailing/services/engine-bay-detailing.webp"
  },
  {
    title: "Headlight Restoration",
    description: "Restore cloudy or oxidized headlights for a clearer, cleaner appearance.",
    icon: Lightbulb,
    image: "/clients/lalos-detailing/services/headlight-restoration.webp"
  },
  {
    title: "Polishing & Paint Care",
    description: "Improve gloss and reduce the appearance of light imperfections and dull paint.",
    icon: SprayCan,
    image: "/clients/lalos-detailing/services/paint-polishing.webp"
  },
  {
    title: "Full Deluxe Detail",
    description: "A complete interior-and-exterior transformation for vehicles needing more comprehensive care.",
    icon: Shield,
    image: "/clients/lalos-detailing/hero/hero-machine-polishing.webp"
  },
  {
    title: "Food Truck & Trailer",
    description: "Specialized cleaning options for food trucks, work trailers, and larger vehicles.",
    icon: Truck,
    image: "/clients/lalos-detailing/mobile-service/mobile-detailing-setup.webp"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader 
          eyebrow="Our Services"
          title="Complete Care for Every Part of Your Vehicle."
          centered
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-surface-charcoal border border-border-light rounded-xl overflow-hidden hover:border-brand-red transition-all duration-300 hover:shadow-[0_0_30px_rgba(227,27,35,0.15)] flex flex-col h-full"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-charcoal to-transparent z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 text-brand-red">
                    <Icon size={20} />
                  </div>
                </div>
                
                <div className="p-6 relative z-20 flex-1 flex flex-col">
                  <h3 className="text-xl font-heading uppercase text-white mb-3 group-hover:text-brand-red transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
