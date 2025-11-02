import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Quantum computing visualization"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
          {/* Main Tagline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Building{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-glow-pulse">
              Smart
            </span>
            , Scalable, and{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              Stunning
            </span>{" "}
            Digital Experiences
          </h1>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            We are <span className="text-primary font-semibold">Quantum Loop</span> — a tech studio that crafts websites and apps for brands and startups.
          </p>

          {/* CTA Button */}
          <div className="pt-6">
            <Button
              variant="hero"
              size="lg"
              onClick={scrollToContact}
              className="text-lg px-8 py-6 group"
            >
              Let's Build Together
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Tech Icons */}
          <div className="pt-12 flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="text-sm font-medium">Powered by:</div>
            <div className="flex gap-6 text-muted-foreground text-sm font-medium">
              <span>React</span>
              <span>•</span>
              <span>Node.js</span>
              <span>•</span>
              <span>MongoDB</span>
              <span>•</span>
              <span>Next.js</span>
              <span>•</span>
              <span>Firebase</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
