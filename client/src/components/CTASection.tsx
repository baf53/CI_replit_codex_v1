import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email signup:', email);
    setIsSubmitted(true);
    // Reset after 3 seconds for demo
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail("");
    }, 3000);
  };

  const handleDemoRequest = () => {
    console.log('Demo request clicked');
  };

  const handleContactClick = (method: string) => {
    console.log(`Contact via ${method} clicked`);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 to-primary/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Main CTA */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to transform your community?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Join hundreds of community leaders who are scaling their impact, 
              reducing administrative burden, and maintaining community control.
            </p>

            <div className="space-y-6">
              {/* Email Signup */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Get early access</h3>
                {!isSubmitted ? (
                  <form onSubmit={handleEmailSubmit} className="flex gap-3">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1"
                      data-testid="input-email"
                    />
                    <Button type="submit" data-testid="button-signup">
                      Sign Up
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                ) : (
                  <div className="text-center py-4">
                    <div className="text-primary font-semibold mb-2">Thank you!</div>
                    <div className="text-sm text-muted-foreground">
                      We'll be in touch with early access details.
                    </div>
                  </div>
                )}
              </Card>

              {/* Demo Request */}
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  Want to see it in action first?
                </p>
                <Button 
                  size="lg"
                  onClick={handleDemoRequest}
                  className="px-8"
                  data-testid="button-main-demo"
                >
                  Schedule a 15-minute Demo
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <Card className="p-8">
              <h3 className="text-2xl font-semibold mb-6">Get in touch</h3>
              
              <div className="space-y-6">
                <div 
                  className="flex items-center space-x-4 cursor-pointer hover:text-primary transition-colors"
                  onClick={() => handleContactClick('email')}
                  data-testid="contact-email"
                >
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Email us</div>
                    <div className="text-sm text-muted-foreground">info@ourcollectiveimpact.com</div>
                  </div>
                </div>

                <div 
                  className="flex items-center space-x-4 cursor-pointer hover:text-primary transition-colors"
                  onClick={() => handleContactClick('phone')}
                  data-testid="contact-phone"
                >
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Call us</div>
                    <div className="text-sm text-muted-foreground">(918) 960-0229</div>
                  </div>
                </div>

                <div 
                  className="flex items-center space-x-4 cursor-pointer hover:text-primary transition-colors"
                  onClick={() => handleContactClick('office')}
                  data-testid="contact-office"
                >
                  <div className="p-3 rounded-lg bg-primary/10">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Visit us</div>
                    <div className="text-sm text-muted-foreground">12 N Cheyenne Ave #341 Tulsa, OK 74103</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  Prefer to start with a conversation? We're here to listen and learn 
                  about your community's unique needs.
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by community organizations nationwide
          </p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            {/* Placeholder for partner logos */}
            <div className="text-2xl font-bold text-muted-foreground">LISC</div>
            <div className="text-2xl font-bold text-muted-foreground">NeighborWorks</div>
            <div className="text-2xl font-bold text-muted-foreground">Enterprise</div>
            <div className="text-2xl font-bold text-muted-foreground">NLIHC</div>
          </div>
        </div>
      </div>
    </section>
  );
}