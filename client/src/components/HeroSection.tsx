import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage1 from "@assets/hero-image-1.png";
import heroImage2 from "@assets/hero-image-2.png";

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = [heroImage2, heroImage1];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleIndicatorClick = (index: number) => {
    console.log(`Clicked indicator ${index}, setting currentImageIndex to ${index}`);
    setCurrentImageIndex(index);
  };

  // Add debugging for state changes
  useEffect(() => {
    console.log(`currentImageIndex changed to: ${currentImageIndex}`);
  }, [currentImageIndex]);

  const handleRequestDemo = () => {
    console.log('Request demo clicked');
  };

  const handleLearnMore = () => {
    console.log('Learn more clicked');
    // Scroll to features section
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image}
              alt={`Community development scene ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-20 h-full flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            <h1 className="space-y-2 md:space-y-3 mb-8">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                <div className="relative inline-block">
                  Your vision.
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/60 transform -skew-x-12 -translate-y-1"></div>
                </div>
              </div>
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                <div className="relative inline-block">
                  Our tools.
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/60 transform -skew-x-12 -translate-y-1"></div>
                </div>
              </div>
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                <div className="relative inline-block">
                  Stronger neighborhoods.
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/60 transform -skew-x-12 -translate-y-1"></div>
                </div>
              </div>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-6">
              Empower grassroots leaders with the tools to navigate funding, compliance, 
              and community development. All in one trusted platform.
            </p>

            <p className="text-lg text-white/80 leading-relaxed max-w-2xl mb-8">
              Join community changemakers who are scaling affordable housing projects, 
              simplifying multi-year planning, and maintaining autonomy from donors.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                size="lg"
                onClick={handleRequestDemo}
                className="px-8 py-4 text-lg font-semibold shadow-lg"
                data-testid="button-hero-demo"
              >
                Request a Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleLearnMore}
                className="border-2 border-white text-white hover:bg-white hover:text-foreground px-8 py-4 text-lg font-semibold bg-white/10 backdrop-blur-sm"
                data-testid="button-hero-learn"
              >
                See How It Works
              </Button>
            </div>

            {/* Trusted by indicator */}
            <div className="text-white/70 text-sm">
              Trusted by 200+ community organizations nationwide
            </div>
          </div>
        </div>
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex space-x-3">
          {heroImages.map((_, index) => {
            const isActive = index === currentImageIndex;
            const baseClasses = "w-3 h-3 rounded-full transition-all duration-300";
            const activeClasses = "bg-white scale-125 shadow-lg";
            const inactiveClasses = "bg-white/60 hover:bg-white/80";
            
            console.log(`Indicator ${index}: isActive=${isActive}, currentImageIndex=${currentImageIndex}`);
            
            return (
              <button
                key={`indicator-${index}-${currentImageIndex}`}
                className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
                onClick={() => handleIndicatorClick(index)}
                aria-label={`View image ${index + 1}`}
                aria-pressed={isActive}
                data-testid={`image-indicator-${index}`}
              />
            );
          })}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>
    </section>
  );
}