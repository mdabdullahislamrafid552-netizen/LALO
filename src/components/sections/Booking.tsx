import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { siteConfig } from '../../data/config';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const FORM_ENDPOINT = ""; // Configure this with your real endpoint (e.g. Formspree, Netlify Forms)

const vehicleTypes = [
  "Coupe", "Sedan", "SUV", "Truck", "XL SUV / Three-Row Vehicle", "Food Truck", "Trailer", "Other"
];

const services = [
  "Basic Detail", "Interior Detail", "Exterior Detail", "Deluxe Detail", "Full Deluxe Detail", 
  "Deep Cleaning / Extraction", "Engine-Bay Detail", "Headlight Restoration", "Polishing / Paint Care", 
  "Food Truck / Trailer Detail", "Custom Quote"
];

export function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Client-side validation is handled by 'required' attributes on inputs, 
    // but we can add additional logic here if needed.

    if (!FORM_ENDPOINT) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      setErrorMessage("Form submission endpoint is not configured. Please contact us directly by phone.");
      return;
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        form.reset();
      } else {
        setSubmitStatus('error');
        setErrorMessage("There was a problem submitting your request. Please try again or call us.");
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-24 relative overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/95 z-10" />
        <img 
          src="/clients/lalos-detailing/hero/hero-machine-polishing.webp" 
          alt="Booking background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-20">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info Column */}
          <div className="w-full lg:w-1/3">
            <SectionHeader 
              eyebrow="Book Your Detail"
              title="Ready to Bring Your Vehicle Back to Life?"
              className="mb-10"
            />
            
            <div className="space-y-8 text-white mb-10">
              <div>
                <h4 className="text-brand-red font-heading tracking-widest uppercase text-sm mb-2">Phone</h4>
                <a href={siteConfig.phoneLink} className="text-2xl font-medium hover:text-brand-red transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              
              <div>
                <h4 className="text-brand-red font-heading tracking-widest uppercase text-sm mb-2">Location</h4>
                <p className="text-lg">{siteConfig.location}</p>
              </div>
              
              <div>
                <h4 className="text-brand-red font-heading tracking-widest uppercase text-sm mb-2">Instagram</h4>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-lg hover:text-brand-red transition-colors">
                  {siteConfig.instagram}
                </a>
              </div>
            </div>

            <Button asChild variant="outline" className="w-full sm:w-auto">
              <a href={siteConfig.phoneLink}>Call or Text Now</a>
            </Button>
          </div>

          {/* Form Column */}
          <div className="w-full lg:w-2/3">
            <div className="bg-surface-charcoal border border-border-light rounded-xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
              {submitStatus === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-green-500" />
                  </div>
                  <h3 className="text-3xl font-heading uppercase text-white mb-4">Request Received</h3>
                  <p className="text-text-muted max-w-md">
                    Thank you for reaching out. We will review your details and contact you shortly to confirm pricing and availability.
                  </p>
                  <Button 
                    className="mt-8"
                    onClick={() => setSubmitStatus('idle')}
                  >
                    Submit Another Request
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {submitStatus === 'error' && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded p-4 flex items-start gap-3">
                      <AlertCircle className="text-brand-red flex-shrink-0 mt-0.5" />
                      <p className="text-brand-red text-sm">{errorMessage}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm text-gray-300 font-medium">Full Name <span className="text-brand-red">*</span></label>
                      <input required type="text" id="name" name="name" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm text-gray-300 font-medium">Phone Number <span className="text-brand-red">*</span></label>
                      <input required type="tel" id="phone" name="phone" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="(555) 555-5555" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm text-gray-300 font-medium">Email Address <span className="text-brand-red">*</span></label>
                    <input required type="email" id="email" name="email" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="john@example.com" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="year" className="text-sm text-gray-300 font-medium">Vehicle Year <span className="text-brand-red">*</span></label>
                      <input required type="text" id="year" name="year" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="2024" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="make" className="text-sm text-gray-300 font-medium">Vehicle Make <span className="text-brand-red">*</span></label>
                      <input required type="text" id="make" name="make" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="Toyota" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="model" className="text-sm text-gray-300 font-medium">Vehicle Model <span className="text-brand-red">*</span></label>
                      <input required type="text" id="model" name="model" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="Camry" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="type" className="text-sm text-gray-300 font-medium">Vehicle Type <span className="text-brand-red">*</span></label>
                      <select required id="type" name="type" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors appearance-none">
                        <option value="" disabled selected>Select Type</option>
                        {vehicleTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm text-gray-300 font-medium">Desired Service <span className="text-brand-red">*</span></label>
                      <select required id="service" name="service" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors appearance-none">
                        <option value="" disabled selected>Select Service</option>
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="condition" className="text-sm text-gray-300 font-medium">Vehicle Condition</label>
                    <input type="text" id="condition" name="condition" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="e.g. Heavy pet hair, light dust, etc." />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="location" className="text-sm text-gray-300 font-medium">Service Address or ZIP Code <span className="text-brand-red">*</span></label>
                    <input required type="text" id="location" name="location" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="Fort Worth, TX 76102" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="date" className="text-sm text-gray-300 font-medium">Preferred Date</label>
                      <input type="date" id="date" name="date" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="time" className="text-sm text-gray-300 font-medium">Preferred Time</label>
                      <select id="time" name="time" className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors appearance-none">
                        <option value="">Any Time</option>
                        <option value="morning">Morning (8AM - 12PM)</option>
                        <option value="afternoon">Afternoon (12PM - 4PM)</option>
                        <option value="evening">Late Afternoon (4PM - 6PM)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="details" className="text-sm text-gray-300 font-medium">Additional Details</label>
                    <textarea id="details" name="details" rows={4} className="w-full bg-surface border border-border-light rounded px-4 py-3 text-white focus:border-brand-red focus:outline-none transition-colors resize-none" placeholder="Any specific issues or areas to focus on?"></textarea>
                  </div>

                  <div className="flex items-start gap-3 mt-4">
                    <input required type="checkbox" id="consent" name="consent" className="mt-1 flex-shrink-0 w-4 h-4 accent-brand-red" />
                    <label htmlFor="consent" className="text-sm text-text-muted">
                      I consent to being contacted by Lalo's Detailing regarding my quote request. 
                      Final pricing will be confirmed before service begins.
                    </label>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="w-full mt-6"
                  >
                    {isSubmitting ? 'Submitting...' : 'Request My Detailing Quote'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
