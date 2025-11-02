import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "Odyssey8 Website",
      category: "Web Development",
      role: "Frontend Developer / UI Designer",
      tech: ["React", "Node.js", "Cloudinary"],
      description: "Collaboratively developed the main website of Odyssey8 with two other interns during my internship. Focused on creating a responsive layout, visually engaging design, and optimized product presentation for a smoother user experience.",
      outcome: "Improved overall site performance and modernized the brand’s online presence, leading to faster load times and better product visibility.",
      image: "bg-gradient-to-br from-blue-500 to-purple-600",
      link: "https://odyssey8.in/",
      github: "https://github.com/Iconic-017/WanderKaro"
    },
    {
      title: "OutfitFlex: Smart Fashion Companion App",
      category: "Mobile App",
      role: "Full Stack Mobile Developer",
      tech: ["React Native", "Supabase", "Tailwind CSS", "TypeScript", "Framer Motion"],
      description: "Developed a cloud-connected mobile app that lets users digitize their wardrobe, create outfits, and receive AI-powered fashion recommendations. Integrated weather-based outfit suggestions, calendar planning, and secure Supabase authentication.",
      outcome: "Built a seamless virtual wardrobe experience combining AI and fashion for a personalized styling assistant on mobile.",
      image: "bg-gradient-to-br from-violet-500 to-fuchsia-600",
      link: "https://github.com/ritika-chaudhary-21/OutfitFlex-app",
      github: "https://github.com/ritika-chaudhary-21/OutfitFlex-app"
    },
    {
      title: "Portfolio Website",
      category: "Web Development",
      role: "Frontend Developer / Designer",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
      description: "Designed and developed my personal portfolio website to showcase projects, internships, and certifications with a clean UI and interactive animations. Integrated Calendly for call scheduling and contact form for direct communication.",
      outcome: "Deployed a fast, responsive, and modern portfolio site that effectively represents my professional journey and technical expertise.",
      image: "bg-gradient-to-br from-orange-500 to-red-600",
      link: "https://github.com/ritika-chaudhary-21/Portfolio-Website",
      github: "https://github.com/ritika-chaudhary-21/Portfolio-Website"
    },
    {
      title: "BrewQ: Café Discovery App",
      category: "Mobile App",
      role: "UI/UX Designer & React Native Developer",
      tech: ["React Native", "Supabase", "Tailwind CSS"],
      description: "Currently developing a warm, coffee-themed mobile app that helps users discover, order from, and review cafés nearby. Features include location-based search, order-ahead functionality, and personalized recommendations.",
      outcome: "Designed engaging onboarding screens and responsive UI aimed at enhancing user experience and brand aesthetics.",
      image: "bg-gradient-to-br from-amber-500 to-yellow-600",
      link: "https://github.com/ritika-chaudhary-21/BrewQ",
      github: "https://github.com/ritika-chaudhary-21/BrewQ"
    },
    {
      title: "AI Medical Assistance",
      category: "Web App / AI Assistant",
      role: "Full-Stack Developer",
      tech: ["Next.js", "Vercel", "AI SDK", "Node.js"],
      description: "Developed an AI-powered medical assistant web application that supports users in querying symptoms, understanding medical reports, and receiving contextualised health-guidance in a conversational UI.",
      outcome: "Launched a responsive, cloud-deployed tool that integrates AI chat capabilities and medical-context features, showcasing ability to build real-world AI-driven web solutions.",
      image: "bg-gradient-to-br from-teal-500 to-indigo-600",
      link: "https://pp-ai-medical-assistance.vercel.app/",
      github: "https://github.com/vanmol10/PP-AI-Medical-Assistance"
    },
    {
      title: "Secure PDF-to-DOC Converter",
      category: "Software Development",
      role: "Python Developer / Research Intern",
      tech: ["Python", "Tkinter", "PyMuPDF", "Tesseract OCR"],
      description: "Developed under the Defence Research and Development Organisation (DRDO), this offline document conversion tool securely converts PDF files into editable DOC format. It is designed for high-security environments where internet access is restricted or unavailable, ensuring complete data confidentiality.",
      outcome: "Delivered a lightweight, offline-ready converter supporting both text-based and scanned PDFs using integrated OCR, maintaining formatting and layout accuracy while operating within defense-grade security constraints.",
      image: "bg-gradient-to-br from-gray-700 to-blue-800",
      link: "https://github.com/vanmol10/convertor-",
      github: "https://github.com/vanmol10/convertor-"
    }

  ];

  const categories = ["all", "Web Development", "Full Stack", "Mobile App"];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Showcasing our best work and successful collaborations
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "hero" : "outline"}
                onClick={() => setFilter(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.title}
                className="group glass-effect rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Project Image/Gradient */}
                <div className={`h-48 ${project.image} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <a href={project.link} className="p-2 bg-background/80 rounded-lg hover:bg-background transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a href={project.github} className="p-2 bg-background/80 rounded-lg hover:bg-background transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold">{project.title}</h3>
                      <span className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{project.role}</p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 bg-secondary rounded-full text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm text-primary font-medium">
                      <span className="text-muted-foreground">Outcome: </span>
                      {project.outcome}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
