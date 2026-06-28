export const SchoolAbout = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 bg-brand-gold/20 text-primary font-bold rounded-full text-sm mb-4">
              ABOUT OUR SCHOOL
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              A Legacy of Academic Brilliance since 1995
            </h2>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              Adjiringanor AdMA Primary School has been at the forefront of basic education in the community. 
              Our commitment goes beyond textbooks; we strive to build character, inspire creativity, 
              and prepare our students for the challenges of the future.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary">Our Mission</h3>
                  <p className="text-foreground/60">To provide quality basic education that empowers students to reach their full potential.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-gold flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-xl">V</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary">Our Vision</h3>
                  <p className="text-foreground/60">To be a leading educational institution known for academic excellence and moral uprightness.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/classroom-activity-800a0e3f-1782571859907.webp" 
              alt="Students in classroom" 
              className="rounded-2xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-brand-gold rounded-2xl z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
