import { Check, Sparkles, Zap, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactDialog from "@/components/ContactDialog";

const AppDevelopment = () => {

  const packages = [
    {
      name: "Basic App",
      icon: Sparkles,
      price: "$1,499",
      color: "from-purple-400 to-pink-400",
      features: [
        "Single platform (iOS or Android)",
        "5-7 key screens",
        "Basic UI/UX design",
        "Push notifications",
        "1 month support",
        "App store deployment"
      ],
      popular: false
    },
    {
      name: "Cross-Platform",
      icon: Zap,
      price: "$2,999",
      color: "from-purple-500 to-pink-500",
      features: [
        "iOS & Android apps",
        "10-15 feature-rich screens",
        "Custom animations",
        "API integration",
        "3 months support",
        "Push notifications",
        "In-app purchases",
        "Analytics integration",
        "Social media login"
      ],
      popular: true
    },
    {
      name: "Enterprise App",
      icon: Crown,
      price: "$5,999",
      color: "from-purple-600 to-pink-600",
      features: [
        "Full cross-platform solution",
        "Unlimited screens",
        "Advanced custom features",
        "Backend integration",
        "6 months priority support",
        "Offline functionality",
        "Real-time features",
        "Advanced security",
        "Custom integrations",
        "Regular updates & maintenance"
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
            <div className="inline-block p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-6">
              <div className="w-16 h-16 flex items-center justify-center">
                <span className="text-4xl">📱</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              App Development <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Packages</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Create powerful mobile applications that engage users on iOS and Android. Fast, beautiful, and feature-rich apps built with React Native.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mt-6" />
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={pkg.name}
                className={`relative glass-effect rounded-3xl p-8 hover:scale-105 transition-all duration-500 cursor-pointer hover:ring-2 hover:ring-accent hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] ${
                  pkg.popular ? "ring-2 ring-accent shadow-[0_0_40px_rgba(168,85,247,0.3)]" : ""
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
                        <Check className="w-5 h-5 text-accent" />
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
            <h3 className="text-2xl font-bold mb-4 text-center">Why Choose Our App Development?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl mb-3">🚀</div>
                <h4 className="font-semibold mb-2">Native Performance</h4>
                <p className="text-sm text-muted-foreground">Smooth & fast user experience</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">🎯</div>
                <h4 className="font-semibold mb-2">User-Centric</h4>
                <p className="text-sm text-muted-foreground">Intuitive and engaging interfaces</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-3">🔧</div>
                <h4 className="font-semibold mb-2">Scalable</h4>
                <p className="text-sm text-muted-foreground">Grow with your business</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AppDevelopment;