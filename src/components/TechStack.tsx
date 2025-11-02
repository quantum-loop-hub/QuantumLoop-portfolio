const TechStack = () => {
  const techCategories = [
    {
      category: "Frontend",
      technologies: ["HTML", "CSS", "React", "Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      category: "Backend",
      technologies: ["Node.js", "Express", "Firebase", "Python", "FastAPI"]
    },
    {
      category: "Database",
      technologies: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Supabase"]
    },
    {
      category: "Mobile",
      technologies: ["React Native", "Flutter", "iOS", "Android"]
    },
    {
      category: "Tools & Cloud",
      technologies: ["Vercel", "Render", "AWS", "Cloudinary", "GitHub", "Docker"]
    },
    {
      category: "Design",
      technologies: ["Figma", "Adobe XD", "Framer", "Photoshop"]
    }
  ];

  return (
    <section id="tech-stack" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Tech Stack</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technologies and tools we use to build amazing products
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </div>

          {/* Tech Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techCategories.map((category, index) => (
              <div
                key={category.category}
                className="glass-effect p-6 rounded-2xl hover:scale-105 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-2xl font-bold mb-4 text-primary group-hover:text-accent transition-colors">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-secondary hover:bg-primary hover:text-primary-foreground text-sm rounded-lg transition-all cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Message */}
          <div className="mt-12 text-center glass-effect p-8 rounded-2xl">
            <p className="text-lg text-muted-foreground">
              We constantly explore and adopt new technologies to stay ahead of the curve and deliver the best solutions for our clients.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
