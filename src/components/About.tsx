import { Target, Lightbulb, Users, Zap } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pushing boundaries with cutting-edge solutions"
    },
    {
      icon: Target,
      title: "Simplicity",
      description: "Creating elegant, user-focused experiences"
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working together to achieve greatness"
    },
    {
      icon: Zap,
      title: "Scalability",
      description: "Building for growth and future success"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Quantum Loop</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          {/* Main Content */}
          <div className="space-y-8 mb-16">
            <div className="glass-effect p-8 rounded-2xl animate-slide-in-left">
              <h3 className="text-2xl font-bold mb-4 text-primary">Who We Are</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Quantum Loop is a student-led tech studio driven by creativity and code. 
                We design and build functional digital products — from e-commerce platforms to portfolio websites. 
                Our passion lies in transforming ideas into elegant, scalable solutions that make a real impact.
              </p>
            </div>

            <div className="glass-effect p-8 rounded-2xl animate-slide-in-right">
              <h3 className="text-2xl font-bold mb-4 text-accent">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To help brands go digital with elegant, user-focused solutions. We believe in the power of 
                technology to transform businesses, and we're committed to delivering excellence in every project 
                we undertake.
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="glass-effect p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <value.icon className="w-12 h-12 text-primary mb-4 group-hover:text-accent transition-colors" />
                <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
