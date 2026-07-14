import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { X } from 'lucide-react';
import { siteConfig } from '../../data/config';

const images = [
  { src: "/clients/lalos-detailing/gallery/detailed-white-suv.webp", alt: "White SUV exterior detail" },
  { src: "/clients/lalos-detailing/gallery/premium-interior.webp", alt: "Interior and steering-wheel detail" },
  { src: "/clients/lalos-detailing/gallery/clean-engine-bay.webp", alt: "Engine-bay foam cleaning" },
  { src: "/clients/lalos-detailing/gallery/detailed-sports-car.webp", alt: "Sports-car exterior" },
  { src: "/clients/lalos-detailing/gallery/polished-wheel.webp", alt: "Polished wheel and tire shine" },
  { src: "/clients/lalos-detailing/gallery/restored-headlight.webp", alt: "Restored headlight" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader 
          eyebrow="Project Gallery"
          title="Premium Care in Action."
          centered
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-[4/3] rounded-lg overflow-hidden group cursor-pointer border border-border-light hover:border-brand-red transition-all duration-300"
              onClick={() => setSelectedImage(image.src)}
            >
              <img 
                src={image.src} 
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild variant="outline">
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
              See More on Instagram
            </a>
          </Button>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 lg:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-brand-red transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-full object-contain rounded border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
