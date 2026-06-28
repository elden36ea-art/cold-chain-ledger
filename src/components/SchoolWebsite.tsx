import React from 'react';
import { 
  Book, 
  Users, 
  Award, 
  Clock, 
  ArrowRight, 
  GraduationCap, 
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  BookOpen as BookOpenIcon
} from 'lucide-react';

export function SchoolWebsite() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section id="home" className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/school-building-hero-26876e7f-1782571320790.webp" 
            alt="School Building" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 via-brand-blue/60 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl text-white">
            <div className="inline-block px-4 py-1.5 bg-brand-gold text-slate-900 font-bold text-xs uppercase tracking-widest rounded-full mb-6">
              Official Website
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1]">
              Knowledge for a <span className="text-brand-gold">Brighter Future</span>
            </h1>
            <p className="text-xl text-blue-50 mb-10 leading-relaxed opacity-90">
              Welcome to Adjiringanor AdMA Primary School. We are dedicated to providing a nurturing environment where every child can discover their potential.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-brand-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-gold hover:text-white transition-all shadow-xl active:scale-95">
                Enroll Today
              </button>
              <button className="bg-transparent border-2 border-white/50 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2">
                Learn More <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-brand-blue py-8 relative z-20 -mt-10 mx-4 sm:mx-10 md:mx-20 rounded-2xl shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-black text-brand-gold mb-1">500+</div>
              <div className="text-blue-100 text-sm font-medium uppercase tracking-wide">Students</div>
            </div>
            <div>
              <div className="text-3xl font-black text-brand-gold mb-1">25+</div>
              <div className="text-blue-100 text-sm font-medium uppercase tracking-wide">Expert Teachers</div>
            </div>
            <div>
              <div className="text-3xl font-black text-brand-gold mb-1">100%</div>
              <div className="text-blue-100 text-sm font-medium uppercase tracking-wide">Pass Rate</div>
            </div>
            <div>
              <div className="text-3xl font-black text-brand-gold mb-1">15+</div>
              <div className="text-blue-100 text-sm font-medium uppercase tracking-wide">Extracurriculars</div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about-us" className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-gold rounded-full opacity-20 blur-2xl" />
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/students-in-classroom-8dbe31d6-1782571321598.webp" 
                alt="Students in Class" 
                className="rounded-3xl shadow-2xl relative z-10 w-full"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Best in AdMA</div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-tight">Academic Excellence</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 space-y-8">
              <div>
                <span className="text-brand-blue font-black uppercase tracking-widest text-sm mb-4 block">About Our School</span>
                <h2 className="text-4xl font-black text-slate-900 mb-6">Nurturing Minds, Building <span className="text-brand-blue">Leaders</span></h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Adjiringanor AdMA Primary School is a cornerstone of excellence in the Adentan Municipal area. Our mission is to provide a holistic education that balances academic rigor with moral and social development.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Our Vision", desc: "To be a leading primary institution producing global citizens.", icon: GraduationCap },
                  { title: "Our Mission", desc: "To provide quality basic education for all children.", icon: Book }
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 group hover:bg-brand-blue hover:text-white transition-all">
                    <item.icon className="w-8 h-8 text-brand-blue group-hover:text-brand-gold mb-4 transition-colors" />
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-sm opacity-80">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {['Qualified & Passionate Educators', 'Modern Learning Facilities', 'Safe & Secure Environment', 'Inclusive Community'].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                    <span className="font-medium text-slate-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academics Section */}
      <section id="academics" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-blue font-black uppercase tracking-widest text-sm mb-4 block">Our Programs</span>
            <h2 className="text-4xl font-black text-slate-900 mb-6">Excellence Across All <span className="text-brand-blue">Levels</span></h2>
            <p className="text-slate-600">
              We follow the standard GES curriculum enhanced with modern teaching techniques and digital literacy programs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Preschool & Kindergarten", 
                desc: "A foundation built on play, discovery, and social interaction for our youngest learners.",
                color: "bg-blue-500"
              },
              { 
                title: "Lower Primary (P1-P3)", 
                desc: "Focusing on literacy, numeracy, and environmental studies to build core competencies.",
                color: "bg-brand-gold"
              },
              { 
                title: "Upper Primary (P4-P6)", 
                desc: "Preparing students for JHS through advanced subjects and critical thinking skills.",
                color: "bg-slate-900"
              }
            ].map((program, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:translate-y-[-10px] transition-transform duration-300">
                <div className={`${program.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                  <BookOpenIcon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{program.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {program.desc}
                </p>
                <button className="text-brand-blue font-bold flex items-center gap-2 group hover:gap-3 transition-all">
                  Curriculum Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-brand-blue font-black uppercase tracking-widest text-sm mb-4 block">School Life</span>
              <h2 className="text-4xl font-black text-slate-900 mb-6">Moments of <span className="text-brand-blue">Growth</span></h2>
              <p className="text-slate-600">
                Experience the vibrant life at Adjiringanor AdMA through our events, sports, and classroom activities.
              </p>
            </div>
            <button className="bg-brand-blue text-white px-8 py-3 rounded-full font-bold hover:bg-blue-900 transition-all">
              View All Photos
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 row-span-2 overflow-hidden rounded-3xl shadow-lg relative group cursor-pointer">
              <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/teacher-and-students-aeedd766-1782571323797.webp" alt="Classroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold text-xl">In the Classroom</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-lg relative group cursor-pointer h-64">
              <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/school-sports-field-69f3aa67-1782571320718.webp" alt="Sports" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold text-lg">Field Day</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-lg relative group cursor-pointer h-64">
              <div className="w-full h-full bg-brand-gold flex items-center justify-center p-8 text-center">
                <div className="space-y-4">
                  <Clock className="w-12 h-12 text-white mx-auto" />
                  <h4 className="text-slate-900 font-black text-xl leading-tight">Join Our Community</h4>
                  <button className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-sm">Admissions Open</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-10">
              <div>
                <span className="text-brand-gold font-black uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
                <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Start Your Child's <span className="text-brand-gold">Journey</span> with Us</h2>
                <p className="text-slate-400 text-lg max-w-md">
                  Have questions about admissions or our curriculum? Our team is here to help you.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-slate-400">Adjiringanor, Adentan Municipal, Greater Accra, Ghana</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                    <p className="text-slate-400">+233 (0) 244 000 000</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <Mail className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email Address</h4>
                    <p className="text-slate-400">info@adjiringanor-adma.edu.gh</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold opacity-10 rounded-bl-[100px] transition-all group-hover:w-40 group-hover:h-40" />
              <h3 className="text-2xl font-black text-slate-900 mb-8">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20" placeholder="Kojo Mensah" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Email</label>
                    <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20" placeholder="kojo@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Subject</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20" placeholder="Admissions Inquiry" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Message</label>
                  <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full bg-brand-blue text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-blue-900 transition-all shadow-lg active:scale-95">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
