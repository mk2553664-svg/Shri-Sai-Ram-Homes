import { Phone, MapPin, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-dark text-brand-light flex items-center justify-center rounded-full font-serif text-xl italic">
              S
            </div>
            <span className="font-serif text-2xl font-semibold tracking-wide">
              Shri Sai Ram Homes
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-sm font-bold tracking-widest uppercase hover:text-brand-accent transition-colors">Home</a>
            <a href="#services" className="text-sm font-bold tracking-widest uppercase hover:text-brand-accent transition-colors">Services</a>
            <a href="#about" className="text-sm font-bold tracking-widest uppercase hover:text-brand-accent transition-colors">About</a>
            <a href="#contact" className="text-sm font-bold tracking-widest uppercase hover:text-brand-accent transition-colors">Contact</a>
            
            <a 
              href="https://wa.me/918860985731" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2 border-2 border-brand-dark rounded-full text-sm font-bold tracking-widest uppercase hover:bg-brand-dark hover:text-brand-light transition-all"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-dark">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-light border-b border-brand-dark/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 text-base font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#services" className="block px-3 py-2 text-base font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#about" className="block px-3 py-2 text-base font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>About</a>
            <a href="#contact" className="block px-3 py-2 text-base font-bold uppercase tracking-wider" onClick={() => setIsOpen(false)}>Contact</a>
            <a 
              href="https://wa.me/918860985731" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block px-3 py-2 text-base font-bold uppercase tracking-wider text-brand-accent"
              onClick={() => setIsOpen(false)}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
