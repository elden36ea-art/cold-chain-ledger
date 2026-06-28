import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import * as Sonner from 'sonner';

export const SchoolContact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    Sonner.toast.success("Thank you for your message! We'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Contact Us</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Get in touch with our administration.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-primary">Location</h4>
                <p className="text-foreground/60">Adjiringanor, East Legon, Accra, Ghana</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-primary">Phone</h4>
                <p className="text-foreground/60">+233 24 123 4567</p>
                <p className="text-foreground/60">+233 30 298 7654</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-primary">Email</h4>
                <p className="text-foreground/60">info@adjiringanoradma.edu.gh</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-md border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-primary">Full Name</label>
                  <Input id="name" placeholder="Enter your name" required className="border-slate-200" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-primary">Email Address</label>
                  <Input id="email" type="email" placeholder="Enter your email" required className="border-slate-200" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-primary">Subject</label>
                <Input id="subject" placeholder="What is this regarding?" required className="border-slate-200" />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-primary">Message</label>
                <Textarea id="message" placeholder="Type your message here..." required className="min-h-[150px] border-slate-200" />
              </div>

              <Button type="submit" className="w-full bg-primary text-white hover:bg-primary/90 py-6 text-lg font-bold">
                Send Message <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
