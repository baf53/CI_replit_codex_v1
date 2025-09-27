import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";
import leader1 from "@assets/stock_images/diverse_community_le_d384d802.jpg";
import leader2 from "@assets/stock_images/diverse_community_le_29a2df92.jpg";
import leader3 from "@assets/stock_images/diverse_community_le_237e2b91.jpg";

// todo: remove mock functionality
const testimonials = [
  {
    quote: "Collective Impact transformed how we approach community development. We've reduced administrative time by 60% and secured $2.3M in additional funding this year.",
    name: "Maria Rodriguez",
    title: "Executive Director",
    organization: "Eastside Housing Coalition",
    image: leader1,
    impact: "$2.3M secured",
    fallback: "MR"
  },
  {
    quote: "The compliance reminders alone have saved us from missing three critical deadlines. It's like having a policy expert on our team 24/7.",
    name: "David Chen",
    title: "Community Development Manager", 
    organization: "Riverside Neighborhood Alliance",
    image: leader2,
    impact: "3 deadlines saved",
    fallback: "DC"
  },
  {
    quote: "Our board meetings are so much more productive now. The impact dashboard helps us tell our story with data that city council actually understands.",
    name: "Angela Thompson",
    title: "Board President",
    organization: "Metro Community Land Trust",
    image: leader3,
    impact: "45% faster decisions",
    fallback: "AT"
  }
];

export default function TestimonialsSection() {
  const handleTestimonialClick = (name: string) => {
    console.log(`Testimonial clicked: ${name}`);
  };

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Trusted by community leaders nationwide
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            See how grassroots organizations are scaling their impact while maintaining 
            community control and reducing administrative burden.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-6 hover-elevate cursor-pointer transition-all duration-300 relative"
              onClick={() => handleTestimonialClick(testimonial.name)}
              data-testid={`testimonial-card-${index}`}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4">
                <Quote className="w-8 h-8 text-primary/20" />
              </div>

              <div className="space-y-4">
                {/* Quote */}
                <p className="text-card-foreground leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                {/* Impact Badge */}
                <Badge variant="secondary" className="text-xs">
                  {testimonial.impact}
                </Badge>

                {/* Author Info */}
                <div className="flex items-center space-x-3 pt-2">
                  <Avatar className="w-12 h-12">
                    <AvatarImage 
                      src={testimonial.image} 
                      alt={testimonial.name}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.fallback}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-card-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.title}
                    </div>
                    <div className="text-sm text-primary font-medium">
                      {testimonial.organization}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary">200+</div>
            <div className="text-sm text-muted-foreground">Organizations</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">$50M+</div>
            <div className="text-sm text-muted-foreground">Funding Secured</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">1,200+</div>
            <div className="text-sm text-muted-foreground">Housing Units</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">60%</div>
            <div className="text-sm text-muted-foreground">Time Saved</div>
          </div>
        </div>
      </div>
    </section>
  );
}