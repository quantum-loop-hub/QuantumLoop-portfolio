import { Check, Sparkles, Zap, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactDialog from "@/components/ContactDialog";

const WebDevelopment = () => {

  const packages = [
    {
      name: "Starter",
      icon: Sparkles,
      price: "$499",
      color: "from-blue-400 to-cyan-400",
      features: [
        "5-page responsive website",
        "Mobile-friendly design",
        "Basic SEO optimization",
        "Contact form integration",
        "1 month support",
        "Fast loading speed"
      ],
      popular: false
    },
    {
      name: "Professional",
      icon: Zap,
      price: "$999",
      color: "from-blue-500 to-cyan-500",
      features: [
        "10-page responsive website",
        "Custom design & animations",
        "Advanced SEO optimization",
        "CMS integration",
        "3 months support",
        "Analytics setup",
        "Social media integration",
        "Performance optimization"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: "$2,499",
      color: "from-blue-600 to-cyan-600",
      features: [
        "Unlimited pages",
        "Premium custom design",
        "E-commerce functionality",
        "Advanced CMS",
        "6 months priority support",
        "Custom integrations",
        "Multi-language support",
        "Advanced analytics & reporting",
        "Security features",
        "Regular maintenance"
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
            <div className="inline-block p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl mb-6">
              <div className="w-16 h-16 flex items-center justify-center">
                <span className="text-4xl">🌐</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Web Development <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Packages</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Build stunning, high-performance websites that convert visitors into customers. Choose the perfect package for your business needs.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mt-6" />
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={pkg.name}
                className={`relative glass-effect rounded-3xl p-8 hover:scale-105 transition-all duration-500 cursor-pointer hover:ring-2 hover:ring-primary hover:shadow-[0_0_40px_rgba(0,200,255,0.3)] ${
                  pkg.popular ? "ring-2 ring-primary shadow-[0_0_40px_rgba(0,200,255,0.3)]" : ""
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
                        <Check className="w-5 h-5 text-primary" />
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
            <h3 className="text-2xl font-bold mb-4 text-center">Why Choose Our Web Development?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl mb-3">⚡</div>
                <h4 className="font-semibold mb-2">Lightning Fast</h4>
                <p className="text-sm text-muted-foreground">Optimized for speed and performance</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">📱</div>
                <h4 className="font-semibold mb-2">Mobile First</h4>
                <p className="text-sm text-muted-foreground">Perfect on all devices</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">🎨</div>
                <h4 className="font-semibold mb-2">Custom Design</h4>
                <p className="text-sm text-muted-foreground">Tailored to your brand</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default WebDevelopment;