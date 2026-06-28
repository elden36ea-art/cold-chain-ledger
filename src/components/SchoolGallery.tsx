export const SchoolGallery = () => {
  const images = [
    {
      url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/classroom-activity-800a0e3f-1782571859907.webp',
      title: 'Active Learning',
    },
    {
      url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/school-sports-c7d69f42-1782571860207.webp',
      title: 'Sports Day',
    },
    {
      url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/art-class-1abd8b4e-1782571860445.webp',
      title: 'Creative Arts',
    },
    {
      url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/school-building-c7829a3b-1782571861475.webp',
      title: 'Campus Life',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Photo Gallery</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Take a glimpse into the vibrant life at Adjiringanor AdMA Primary School.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((image, idx) => (
            <div 
              key={idx} 
              className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer shadow-sm"
            >
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold text-lg">{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
