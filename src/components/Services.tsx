import { Globe, Smartphone, Database, TrendingUp, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Globe,
      category: "Web Development",
      services: ["Business Websites", "Portfolio Sites", "E-commerce Platforms"],
      description: "Responsive & SEO-friendly websites using React/Next.js",
      color: "from-blue-500 to-cyan-500",
      path: "/services/web-development"
    },
    {
      icon: Smartphone,
      category: "App Development",
      services: ["Android Apps", "iOS Apps", "Cross-platform"],
      description: "Fast cross-platform apps built with React Native",
      color: "from-purple-500 to-pink-500",
      path: "/services/app-development"
    },
    {
      icon: Database,
      category: "Backend & Database",
      services: ["REST APIs", "Cloud Databases", "Authentication"],
      description: "Secure and scalable Node.js + MongoDB setups",
      color: "from-green-500 to-emerald-500",
      path: "/services/backend-database"
    },
    {
      icon: TrendingUp,
      category: "Brand Add-ons",
      services: ["SEO Optimization", "Analytics", "Maintenance"],
      description: "For long-term growth and stability",
      color: "from-orange-500 to-red-500",
      path: "/services/brand-addons"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your needs
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.category}
                onClick={() => {
                  navigate(service.path);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}

                className="group relative glass-effect p-8 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} p-3 mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                  <service.icon className="w-full h-full text-white" />
                </div>

                {/* Category */}
                <h3 className="text-2xl font-bold mb-3">{service.category}</h3>

                {/* Services List */}
                <ul className="space-y-2 mb-4">
                  {service.services.map((item) => (
                    <li key={item} className="flex items-center text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4 mb-4">
                  {service.description}
                </p>

                {/* View Packages Button */}
                <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                  View Packages
                  <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
