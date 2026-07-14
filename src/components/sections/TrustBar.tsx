import { siteConfig } from '../../data/config';
import { Truck, MapPin, Sparkles, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const items = [
  { icon: Truck, text: 'Fully Mobile Service' },
  { icon: MapPin, text: 'Fort Worth & Surrounding Areas' },
  { icon: Sparkles, text: 'Interior & Exterior Care' },
  { icon: Phone, text: `Call or Text: ${siteConfig.phone}`, href: siteConfig.phoneLink },
];

export function TrustBar() {
  return (
    <div className="relative z-30 -mt-8 px-4 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-surface-charcoal border border-border-light rounded-xl shadow-2xl p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {items.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <>
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white group-hover:border-brand-red transition-all duration-300">
                  <Icon size={24} />
                </div>
                <span className="font-heading tracking-wider uppercase text-sm sm:text-base text-gray-200 group-hover:text-white transition-colors">
                  {item.text}
                </span>
              </>
            );

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                key={index}
                className="flex items-center gap-4 group"
              >
                {item.href ? (
                  <a href={item.href} className="flex items-center gap-4 flex-1">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
