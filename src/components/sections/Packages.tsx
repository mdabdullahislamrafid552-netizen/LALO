import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { packages, addOns } from '../../data/services';
import { Check, Plus } from 'lucide-react';

export function Packages() {
  return (
    <section id="packages" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeader 
          eyebrow="Service Packages"
          title="Choose the Right Level of Detail."
          description="From basic maintenance to complete transformations, we have a package that fits your vehicle's needs. Pricing varies based on vehicle size and condition."
          centered
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-8 mb-20">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface-charcoal border border-border-light rounded-xl overflow-hidden flex flex-col hover:border-brand-red/50 transition-colors"
            >
              <div className="p-8 border-b border-border-light bg-surface/50 relative overflow-hidden">
                {pkg.id === 'full-deluxe' && (
                  <div className="absolute top-4 right-[-35px] bg-brand-red text-white text-xs font-bold uppercase tracking-wider py-1 px-10 rotate-45">
                    Most Popular
                  </div>
                )}
                <h3 className="text-3xl font-heading uppercase text-white mb-2">{pkg.name}</h3>
                <p className="text-text-muted">{pkg.description}</p>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                {pkg.prices.length > 0 && (
                  <div className="mb-8">
                    <h4 className="text-sm font-heading tracking-widest uppercase text-brand-red mb-4">Starting Prices</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                      {pkg.prices.map((price, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <span className="text-gray-300">{price.type}</span>
                          <span className="text-white font-semibold">{price.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex-1 space-y-6">
                  {pkg.exterior.length > 0 && (
                    <div>
                      <h4 className="text-sm font-heading tracking-widest uppercase text-white mb-3 bg-white/5 py-1 px-3 rounded inline-block">Exterior</h4>
                      <ul className="space-y-2">
                        {pkg.exterior.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-text-muted text-sm">
                            <Check size={16} className="text-brand-red flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {pkg.interior.length > 0 && (
                    <div>
                      <h4 className="text-sm font-heading tracking-widest uppercase text-white mb-3 bg-white/5 py-1 px-3 rounded inline-block">Interior</h4>
                      <ul className="space-y-2">
                        {pkg.interior.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-text-muted text-sm">
                            <Check size={16} className="text-brand-red flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {pkg.note && (
                    <div className="text-brand-red text-sm font-medium mt-4">
                      {pkg.note}
                    </div>
                  )}
                </div>

                <div className="mt-10 pt-8 border-t border-border-light">
                  <Button asChild className="w-full">
                    <a href={`#booking?service=${pkg.name.replace(/\s+/g, '-')}`}>Request a Quote</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface border border-border-light rounded-xl p-8 lg:p-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6 border-b border-border-light pb-8">
            <div>
              <h3 className="text-2xl font-heading uppercase text-white mb-2">Popular Add-Ons</h3>
              <p className="text-text-muted text-sm">Customize your detail with additional specialized services.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {addOns.map((addon, index) => (
              <div key={index} className="flex items-center justify-between pb-4 border-b border-border-light/50 group">
                <div className="flex items-center gap-3 text-gray-300 group-hover:text-white transition-colors">
                  <Plus size={16} className="text-brand-red" />
                  <span className="text-sm font-medium">{addon.name}</span>
                </div>
                <span className="text-brand-red text-sm font-semibold">{addon.price}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="mt-8 text-center text-sm text-text-muted max-w-2xl mx-auto">
          * Final pricing may vary based on vehicle size, condition, exact service requirements, and requested add-ons. Quotes provided before service begins.
        </div>
      </div>
    </section>
  );
}
