import { motion } from 'motion/react';
import { ShieldCheck, CheckCircle2, BadgePercent, Clock } from 'lucide-react';

const highlights = [
  {
    title: 'Trusted Local Dealer',
    description: 'Deep knowledge of Dwarka Sector 1–23 and surrounding areas.',
    icon: ShieldCheck,
  },
  {
    title: 'Verified Properties',
    description: 'Every property is thoroughly checked for legal compliance and quality.',
    icon: CheckCircle2,
  },
  {
    title: 'Best Deals',
    description: 'Negotiating the most favorable terms for buyers, sellers, and renters.',
    icon: BadgePercent,
  },
  {
    title: 'Hassle-Free Process',
    description: 'From viewing to documentation, we handle everything for you.',
    icon: Clock,
  },
];

export default function Highlights() {
  return (
    <section className="py-24 bg-brand-dark text-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              Why Choose <br />
              <span className="italic text-brand-accent">Shri Sai Ram Homes?</span>
            </h2>
            <p className="text-brand-light/90 font-medium leading-relaxed mb-8 max-w-md">
              We believe in building relationships based on trust, transparency, and mutual respect. Our commitment is to provide you with the best real estate solutions tailored to your specific needs.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <item.icon className="w-6 h-6 text-brand-accent" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-lg">{item.title}</h4>
                    <p className="text-base text-brand-light/80 font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="aspect-square w-full max-w-md rounded-full overflow-hidden border-4 border-brand-accent/20 p-4">
              <div className="w-full h-full rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Real Estate Handshake" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
