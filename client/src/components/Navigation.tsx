import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import collectiveImpactLogo from "@assets/05 ColorLogoLong_1759023508812.jpg";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    console.log('Mobile menu toggled:', !isMobileMenuOpen);
  };

  const handleNavClick = (section: string) => {
    console.log(`Navigation to ${section} clicked`);
    setIsMobileMenuOpen(false);
  };

  const handleDemoClick = () => {
    console.log('Request demo clicked');
    setIsMobileMenuOpen(false);
  };

  const handleLoginClick = () => {
    console.log('Login clicked - navigating to signin');
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src={collectiveImpactLogo} 
              alt="Collective Impact" 
              className="h-8 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick('features')}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-features"
            >
              Features
            </button>
            <button
              onClick={() => handleNavClick('testimonials')}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-testimonials"
            >
              Success Stories
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-contact"
            >
              Contact
            </button>
            <Button 
              onClick={handleDemoClick}
              className="px-6"
              data-testid="button-demo"
            >
              Request Demo
            </Button>
            <Link
              to="/signin"
              className="rounded-lg px-4 py-2 font-medium bg-teal-600 text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400"
              data-testid="button-login"
            >
              Login
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={toggleMobileMenu}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => handleNavClick('features')}
                className="block w-full text-left px-3 py-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
                data-testid="mobile-nav-features"
              >
                Features
              </button>
              <button
                onClick={() => handleNavClick('testimonials')}
                className="block w-full text-left px-3 py-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
                data-testid="mobile-nav-testimonials"
              >
                Success Stories
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="block w-full text-left px-3 py-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <div className="px-3 py-2">
                <Button 
                  onClick={handleDemoClick}
                  className="w-full mb-2"
                  data-testid="mobile-button-demo"
                >
                  Request Demo
                </Button>
                <Link
                  to="/signin"
                  className="block w-full text-center rounded-lg px-4 py-2 font-medium bg-teal-600 text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  data-testid="mobile-button-login"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}