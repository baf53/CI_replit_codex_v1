import { Button } from "@/components/ui/button";
import { Mail, Twitter, Linkedin, Facebook, Instagram } from "lucide-react";
import collectiveImpactLogo from "@assets/05 ColorLogoLong_1759023949064.jpg";

export default function Footer() {
  const handleLinkClick = (link: string) => {
    console.log(`Footer link clicked: ${link}`);
  };

  const handleSocialClick = (platform: string) => {
    console.log(`Social link clicked: ${platform}`);
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img 
                src={collectiveImpactLogo} 
                alt="Collective Impact" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Tools for local leaders to expand affordable housing and strengthen neighborhoods.
            </p>
            <div className="flex space-x-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => handleSocialClick('twitter')}
                data-testid="social-twitter"
              >
                <Twitter className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => handleSocialClick('linkedin')}
                data-testid="social-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => handleSocialClick('facebook')}
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => handleSocialClick('instagram')}
                data-testid="social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => handleSocialClick('email')}
                data-testid="social-email"
              >
                <Mail className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-semibold text-card-foreground mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => handleLinkClick('features')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-features"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('pricing')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-pricing"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('security')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-security"
                >
                  Security
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('integrations')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-integrations"
                >
                  Integrations
                </button>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-card-foreground mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => handleLinkClick('help')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-help"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('community')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-community"
                >
                  Community
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('resources')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-resources"
                >
                  Resources
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('contact')}
                  className="text-muted-foreground hover:text-card-foreground transition-colors text-left"
                  data-testid="footer-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Collective Impact. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button 
              onClick={() => handleLinkClick('privacy')}
              className="text-sm text-muted-foreground hover:text-card-foreground transition-colors"
              data-testid="footer-privacy"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => handleLinkClick('terms')}
              className="text-sm text-muted-foreground hover:text-card-foreground transition-colors"
              data-testid="footer-terms"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}