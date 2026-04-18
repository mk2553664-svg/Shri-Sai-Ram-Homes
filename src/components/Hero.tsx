import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-12 lg:pt-0 lg:pb-0">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-light/90 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80" 
          alt="Luxury Home" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-dark/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-accent"></span>
            <span className="text-xs uppercase tracking-widest font-medium">Dwarka, New Delhi</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-[0.9] mb-6">
            Find Your <br />
            <span className="italic text-brand-dark">Perfect</span> <br />
            Property.
          </h1>
          
          <p className="text-lg md:text-xl text-brand-dark/90 mb-8 max-w-md font-medium leading-relaxed">
            Expert services in buying, selling, and renting residential and commercial properties in Dwarka Sector 1–23.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <a 
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-brand-dark text-brand-light rounded-full text-sm font-bold tracking-widest uppercase hover:bg-brand-dark/90 transition-all"
            >
              Get in Touch
            </a>
            <a 
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border-2 border-brand-dark rounded-full text-sm font-bold tracking-widest uppercase hover:bg-brand-dark hover:text-brand-light transition-all group"
            >
              Our Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:block relative"
        >
          <div className="aspect-[3/4] rounded-[2rem] overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Modern Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border border-brand-light/20 rounded-[2rem] m-4"></div>
          </div>
          
          <div className="absolute -bottom-8 -left-8 bg-brand-light p-6 rounded-2xl shadow-xl border border-brand-dark/5">
            <div className="text-4xl font-serif mb-1">10+</div>
            <div className="text-xs uppercase tracking-widest text-brand-dark/60">Years of Trust</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
