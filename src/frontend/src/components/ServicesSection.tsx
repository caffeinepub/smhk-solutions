import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Laptop, 
  Camera, 
  Printer, 
  Network, 
  Monitor, 
  Download, 
  Smartphone, 
  Droplets, 
  Wind,
  Refrigerator
} from 'lucide-react';

const services = [
  {
    icon: Laptop,
    title: 'Computer & Laptop Sales and Service',
    description: 'Complete sales, repair, and maintenance services for all computer and laptop brands.'
  },
  {
    icon: Camera,
    title: 'CCTV Installation & Maintenance',
    description: 'Professional security camera installation and ongoing maintenance for homes and businesses.'
  },
  {
    icon: Printer,
    title: 'Printer Repair & Setup',
    description: 'Expert printer repair, setup, and troubleshooting for all major brands.'
  },
  {
    icon: Network,
    title: 'Network Solutions & New Network Design',
    description: 'Complete networking solutions including design, installation, and configuration.'
  },
  {
    icon: Monitor,
    title: 'Monitor Repair & Supply',
    description: 'Monitor repair services and supply of new monitors for all requirements.'
  },
  {
    icon: Download,
    title: 'Software Installation',
    description: 'Genuine & Client-Supported software installation and licensing solutions.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Repair & Support',
    description: 'Professional mobile phone repair and technical support services.'
  },
  {
    icon: Droplets,
    title: 'Water Purifier Installation & Service',
    description: 'Installation, maintenance, and repair of all water purifier brands.'
  },
  {
    icon: Wind,
    title: 'Air Purifier Service',
    description: 'Complete air purifier maintenance and repair services.'
  },
  {
    icon: Refrigerator,
    title: 'Fridge & Washing Machine Repair',
    description: 'Expert repair and maintenance for refrigerators and washing machines.'
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            🔧 Our Services Include
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technical solutions for all your IT, electronics, and home appliance needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-soft transition-all duration-300 hover:-translate-y-1 border-border/50"
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
