import { Check, Sparkles, Zap, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactDialog from "@/components/ContactDialog";

const BrandAddons = () => {

  const packages = [
    {
      name: "Growth Starter",
      icon: Sparkles,
      price: "$299/mo",
      color: "from-orange-400 to-red-400",
      features: [
        "Basic SEO optimization",
        "Google Analytics setup",
        "Monthly reports",
        "Social media integration",
        "Email support"
      ],
      popular: false
    },
    {
      name: "Business Boost",
      icon: Zap,
      price: "$599/mo",
      color: "from-orange-500 to-red-500",
      features: [
        "Advanced SEO strategy",
        "Comprehensive analytics",
        "Weekly performance reports",
        "Content optimization",
        "Technical maintenance",
        "Social media management",
        "A/B testing",
        "Priority support"
      ],
      popular: true
    },
    {
      name: "Enterprise Suite",
      icon: Crown,
      price: "$1,299/mo",
      color: "from-orange-600 to-red-600",
      features: [
        "Full SEO management",
        "Advanced analytics & AI insights",
        "Daily monitoring",
        "Content strategy & creation",
        "24/7 maintenance",
        "Multi-platform management",
        "Conversion optimization",
        "Dedicated account manager",
        "Custom integrations",
        "Competitor analysis"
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
            <div className="inline-block p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl mb-6">
              <div className="w-16 h-16 flex items-center justify-center">
                <span className="text-4xl">📈</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Brand Add-ons <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Packages</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Grow your digital presence with ongoing optimization, analytics, and maintenance. Keep your brand thriving in the digital landscape.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mt-6" />
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={pkg.name}
                className={`relative glass-effect rounded-3xl p-8 hover:scale-105 transition-all duration-500 cursor-pointer hover:ring-2 hover:ring-orange-500 hover:shadow-[0_0_40px_rgba(249,115,22,0.3)] ${
                  pkg.popular ? "ring-2 ring-orange-500 shadow-[0_0_40px_rgba(249,115,22,0.3)]" : ""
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
                        <Check className="w-5 h-5 text-orange-500" />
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
            <h3 className="text-2xl font-bold mb-4 text-center">Why Choose Our Brand Add-ons?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl mb-3">📊</div>
                <h4 className="font-semibold mb-2">Data-Driven</h4>
                <p className="text-sm text-muted-foreground">Make informed decisions</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">🎯</div>
                <h4 className="font-semibold mb-2">Results-Focused</h4>
                <p className="text-sm text-muted-foreground">Measurable growth</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">🔄</div>
                <h4 className="font-semibold mb-2">Continuous</h4>
                <p className="text-sm text-muted-foreground">Ongoing optimization</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BrandAddons;