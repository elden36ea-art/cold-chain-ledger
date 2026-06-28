import { BookOpen, Palette, Trophy, Users } from 'lucide-react';

export const SchoolPrograms = () => {
  const programs = [
    {
      title: 'Academic Excellence',
      description: 'Rigorous curriculum following national standards with a focus on literacy and numeracy.',
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Creative Arts',
      description: 'Nurturing creativity through music, dance, painting, and drama classes.',
      icon: Palette,
      color: 'bg-pink-100 text-pink-600',
    },
    {
      title: 'Physical Education',
      description: 'Promoting health and teamwork through various sports and physical activities.',
      icon: Trophy,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Social Skills',
      description: 'Developing leadership and interpersonal skills through clubs and community service.',
      icon: Users,
      color: 'bg-green-100 text-green-600',
    },
  ];

  return (
    <section id="programs" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Academic Programs</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            We offer a comprehensive educational experience designed to develop the whole child.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <div 
              key={program.title} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
            >
              <div className={`w-14 h-14 rounded-xl ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <program.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">{program.title}</h3>
              <p className="text-foreground/60 leading-relaxed">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
