import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export const SchoolHero = () => {
  return (
    <section id="home" className="relative pt-24 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/school-building-c7829a3b-1782571861475.webp"
          alt="School Building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center md:text-left">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Excellence in <span className="text-brand-gold">Education</span>, Integrity in Life.
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
            Welcome to Adjiringanor AdMA Primary School. We are dedicated to fostering a nurturing 
            environment where every child can excel academically, socially, and morally.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" className="bg-brand-gold text-primary hover:bg-brand-gold/90 font-bold px-8">
              Learn More
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 px-8">
              Contact Us <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Gold Strip */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-brand-gold"></div>
    </section>
  );
};
