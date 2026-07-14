import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/config';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Results', href: '#results' },
  { name: 'Packages', href: '#packages' },
  { name: 'How It Works', href: '#process' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md border-b border-border-light py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="flex-shrink-0" onClick={closeMenu}>
            <img 
              src="/clients/lalos-detailing/brand/logo-header-desktop.png" 
              alt={siteConfig.name} 
              className="hidden md:block h-16 w-auto object-contain"
            />
            <img 
              src="/clients/lalos-detailing/brand/logo-header-mobile.png" 
              alt={siteConfig.name} 
              className="block md:hidden h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-heading tracking-wider uppercase text-text hover:text-brand-red transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button asChild>
              <a href="#booking">Book Your Detail</a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[80px] bg-background z-40 lg:hidden overflow-y-auto pb-20"
          >
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] gap-8 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-2xl font-heading tracking-widest uppercase text-white hover:text-brand-red transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-8 flex flex-col gap-4 w-full max-w-sm">
                <Button asChild className="w-full">
                  <a href="#booking" onClick={closeMenu}>Book Your Detail</a>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href={siteConfig.phoneLink} onClick={closeMenu}>Call {siteConfig.phone}</a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
