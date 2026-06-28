import { Facebook, GraduationCap, Instagram, Twitter } from 'lucide-react';

export const SchoolFooter = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="h-8 w-8 text-brand-gold" />
              <span className="font-bold text-xl tracking-tight">Adjiringanor AdMA</span>
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              Empowering the next generation with quality education and moral values in the heart of Adjiringanor.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-primary transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-gold">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-white/70 hover:text-brand-gold transition-colors">Home</a></li>
              <li><a href="#about" className="text-white/70 hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="#programs" className="text-white/70 hover:text-brand-gold transition-colors">Programs</a></li>
              <li><a href="#gallery" className="text-white/70 hover:text-brand-gold transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-brand-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-gold">Academic</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-brand-gold transition-colors">Admissions</a></li>
              <li><a href="#" className="text-white/70 hover:text-brand-gold transition-colors">School Calendar</a></li>
              <li><a href="#" className="text-white/70 hover:text-brand-gold transition-colors">Curriculum</a></li>
              <li><a href="#" className="text-white/70 hover:text-brand-gold transition-colors">School Portal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-gold">Newsletter</h4>
            <p className="text-white/70 mb-4">Stay updated with our latest news and events.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border-white/20 text-white px-4 py-2 rounded-lg flex-grow focus:outline-none focus:ring-2 focus:ring-brand-gold"
              />
              <button className="bg-brand-gold text-primary font-bold px-4 py-2 rounded-lg hover:bg-brand-gold/90 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
          <p>© {new Date().getFullYear()} Adjiringanor AdMA Primary School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
