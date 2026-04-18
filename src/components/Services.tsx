import { motion } from 'motion/react';
import { Home, Key, Building2, TrendingUp } from 'lucide-react';

const services = [
  {
    title: 'Property Buying',
    description: 'Find your dream home or commercial space with our verified listings and expert guidance.',
    icon: Home,
  },
  {
    title: 'Property Selling',
    description: 'Get the best market value for your property with our extensive network and marketing strategies.',
    icon: Key,
  },
  {
    title: 'Rental Services',
    description: 'Hassle-free renting solutions for both landlords and tenants with complete documentation support.',
    icon: Building2,
  },
  {
    title: 'Investment Consultation',
    description: 'Strategic advice on real estate investments to maximize your returns in the Delhi NCR region.',
    icon: TrendingUp,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest uppercase text-brand-accent mb-4">What We Do</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6">Expert Real Estate Services</h3>
          <p className="text-brand-dark/90 font-medium text-lg leading-relaxed">
            We provide a smooth, transparent experience for all your real estate needs in Dwarka and nearby areas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-brand-light/50 border border-brand-dark/5 hover:border-brand-accent/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-dark text-brand-light flex items-center justify-center mb-6 group-hover:bg-brand-accent transition-colors">
                <service.icon size={24} strokeWidth={2} />
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">{service.title}</h4>
              <p className="text-base text-brand-dark/90 font-medium leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
