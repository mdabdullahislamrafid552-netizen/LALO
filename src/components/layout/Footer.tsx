import { siteConfig } from '../../data/config';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border-light relative overflow-hidden">
      {/* Decorative Red Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red/0 via-brand-red to-brand-red/0 opacity-50" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col items-start">
            <div className="bg-white rounded-full p-2 mb-6 inline-block">
              <img 
                src="/clients/lalos-detailing/brand/logo-footer.png" 
                alt={siteConfig.name} 
                className="w-32 h-32 object-contain"
              />
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-6 max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-4">
              <a 
                href={siteConfig.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-muted hover:text-brand-red transition-colors flex items-center justify-center w-10 h-10 rounded-full border border-border-light hover:border-brand-red bg-surface"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading tracking-wider uppercase text-white mb-6 text-lg">Contact Info</h3>
            <ul className="flex flex-col gap-4 text-text-muted">
              <li>
                <span className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-1">Phone</span>
                <a href={siteConfig.phoneLink} className="hover:text-brand-red transition-colors text-lg font-medium text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <span className="block text-white/50 text-xs font-semibold uppercase tracking-wider mb-1">Location</span>
                <span className="text-sm">{siteConfig.location}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-heading tracking-wider uppercase text-white mb-6 text-lg">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-text-muted text-sm">
              <li><a href="#services" className="hover:text-brand-red transition-colors">Our Services</a></li>
              <li><a href="#results" className="hover:text-brand-red transition-colors">Real Results</a></li>
              <li><a href="#packages" className="hover:text-brand-red transition-colors">Detailing Packages</a></li>
              <li><a href="#faq" className="hover:text-brand-red transition-colors">FAQs</a></li>
              <li><a href="#booking" className="hover:text-brand-red transition-colors">Request a Quote</a></li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="font-heading tracking-wider uppercase text-white mb-6 text-lg">Payment Methods</h3>
            <div className="flex flex-wrap gap-3">
              {siteConfig.paymentMethods.map(method => (
                <span 
                  key={method} 
                  className="px-4 py-2 rounded border border-border-light bg-surface text-sm text-text-muted"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border-light gap-4">
          <p className="text-text-muted text-sm">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-text-muted hover:text-white transition-colors text-sm uppercase font-heading tracking-wider group"
          >
            Back to Top
            <div className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center group-hover:border-brand-red group-hover:bg-brand-red transition-all">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
