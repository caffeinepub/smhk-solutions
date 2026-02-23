import { Card, CardContent } from '@/components/ui/card';
import { 
  CheckCircle2, 
  Award, 
  DollarSign, 
  Zap, 
  Package, 
  ShieldCheck 
} from 'lucide-react';

const advantages = [
  {
    icon: Award,
    title: 'Expert Technical Support',
    description: 'Certified technicians with years of experience in IT and home appliances'
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Quality Products',
    description: 'Only authentic products and spare parts from trusted manufacturers'
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Competitive rates without compromising on quality or service'
  },
  {
    icon: Zap,
    title: 'Quick Service & Installation',
    description: 'Fast response times and efficient service delivery'
  },
  {
    icon: Package,
    title: 'Complete One-Stop Solution',
    description: 'Everything you need under one roof - from sales to service'
  },
  {
    icon: CheckCircle2,
    title: 'Sales + Service Under One Roof',
    description: 'Seamless experience from purchase to after-sales support'
  }
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ✅ Why Choose Us?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're committed to providing the best service experience with quality and reliability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <Card 
                key={index} 
                className="border-border/50 hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-base">
                        {advantage.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {advantage.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="max-w-3xl mx-auto bg-primary text-primary-foreground border-0">
            <CardContent className="py-12 px-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-primary-foreground/90 mb-6 text-lg">
                Contact us today for reliable, fast, and affordable IT & home appliance solutions
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:+1234567890"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background text-foreground rounded-md font-medium hover:bg-background/90 transition-colors"
                >
                  Call: +91 1234567890
                </a>
                <a 
                  href="mailto:info@smhksolutions.com"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-foreground/10 text-primary-foreground rounded-md font-medium hover:bg-primary-foreground/20 transition-colors"
                >
                  Email Us
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
