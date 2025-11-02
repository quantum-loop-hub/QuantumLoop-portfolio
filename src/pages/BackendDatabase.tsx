import { Check, Sparkles, Zap, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactDialog from "@/components/ContactDialog";

const BackendDatabase = () => {

  const packages = [
    {
      name: "Essential",
      icon: Sparkles,
      price: "$799",
      color: "from-green-400 to-emerald-400",
      features: [
        "REST API development",
        "Basic database setup",
        "User authentication",
        "3 API endpoints",
        "1 month support",
        "Documentation"
      ],
      popular: false
    },
    {
      name: "Advanced",
      icon: Zap,
      price: "$1,799",
      color: "from-green-500 to-emerald-500",
      features: [
        "Complete REST API",
        "Advanced database design",
        "OAuth integration",
        "10+ API endpoints",
        "3 months support",
        "Cloud deployment",
        "Real-time features",
        "Caching setup",
        "API documentation"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: "$3,999",
      color: "from-green-600 to-emerald-600",
      features: [
        "Microservices architecture",
        "Complex database systems",
        "Advanced authentication",
        "Unlimited endpoints",
        "6 months priority support",
        "Load balancing",
        "GraphQL API",
        "Advanced security",
        "Performance monitoring",
        "Automated backups"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl mb-6">
              <div className="w-16 h-16 flex items-center justify-center">
                <span className="text-4xl">💾</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Backend & Database <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">Packages</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Build robust, secure, and scalable backend systems. Power your applications with reliable APIs and efficient database management.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full mt-6" />
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={pkg.name}
                className={`relative glass-effect rounded-3xl p-8 hover:scale-105 transition-all duration-500 cursor-pointer hover:ring-2 hover:ring-green-500 hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] ${
                  pkg.popular ? "ring-2 ring-green-500 shadow-[0_0_40px_rgba(34,197,94,0.3)]" : ""
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pkg.color} p-3 mb-6 animate-float`}>
                  <pkg.icon className="w-full h-full text-white" />
                </div>

                {/* Package Name */}
                <h3 className="text-2xl font-bold mb-6">{pkg.name}</h3>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="mt-1">
                        <Check className="w-5 h-5 text-green-500" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <ContactDialog 
                  variant={pkg.popular ? "hero" : "glass"}
                  className="w-full"
                >
                  Enquire Now
                </ContactDialog>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 max-w-4xl mx-auto glass-effect p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4 text-center">Why Choose Our Backend Solutions?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl mb-3">🔒</div>
                <h4 className="font-semibold mb-2">Secure</h4>
                <p className="text-sm text-muted-foreground">Enterprise-grade security</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">⚡</div>
                <h4 className="font-semibold mb-2">Fast</h4>
                <p className="text-sm text-muted-foreground">Optimized for performance</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">📈</div>
                <h4 className="font-semibold mb-2">Scalable</h4>
                <p className="text-sm text-muted-foreground">Grows with your needs</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BackendDatabase;