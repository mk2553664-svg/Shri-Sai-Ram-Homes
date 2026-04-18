export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-light py-12 border-t border-brand-light/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-light text-brand-dark flex items-center justify-center rounded-full font-serif text-lg italic">
                S
              </div>
              <span className="font-serif text-xl font-semibold tracking-wide">
                Shri Sai Ram Homes
              </span>
            </div>
            <p className="text-sm text-brand-light/60 font-light leading-relaxed max-w-xs">
              Your trusted property dealer in Dwarka, New Delhi. Expert services in buying, selling, and renting.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase mb-4 text-brand-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm text-brand-light/80 font-medium">
              <li><a href="#home" className="hover:text-brand-accent transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase mb-4 text-brand-accent">Service Area</h4>
            <ul className="space-y-2 text-sm text-brand-light/80 font-medium">
              <li>Dwarka Sector 1–23</li>
              <li>Suraj Vihar</li>
              <li>Nearby areas in New Delhi</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-light/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-light/40 font-light tracking-wider uppercase">
          <p>&copy; {new Date().getFullYear()} Shri Sai Ram Homes. All rights reserved.</p>
          <p>Designed for Real Estate Excellence.</p>
        </div>
      </div>
    </footer>
  );
}
