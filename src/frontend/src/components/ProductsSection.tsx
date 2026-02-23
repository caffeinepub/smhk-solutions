import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Droplets, 
  Laptop, 
  Camera, 
  Refrigerator, 
  Network, 
  Printer,
  Home
} from 'lucide-react';

const products = [
  {
    icon: Droplets,
    title: 'Water Purifiers & All Spare Parts',
    badge: 'Popular',
    items: ['RO Systems', 'UV Filters', 'Replacement Parts', 'Membranes']
  },
  {
    icon: Laptop,
    title: 'Computers & Laptops',
    badge: 'Best Sellers',
    items: ['Desktops', 'Laptops', 'Accessories', 'Peripherals']
  },
  {
    icon: Camera,
    title: 'CCTV Cameras & Accessories',
    badge: 'Security',
    items: ['IP Cameras', 'DVR/NVR', 'Cables', 'Power Supplies']
  },
  {
    icon: Refrigerator,
    title: 'Washing Machine & Fridge Spare Parts',
    badge: 'Genuine Parts',
    items: ['Motors', 'Compressors', 'Filters', 'Control Boards']
  },
  {
    icon: Network,
    title: 'Networking Products & Accessories',
    badge: 'Enterprise',
    items: ['Routers', 'Switches', 'Cables', 'Access Points']
  },
  {
    icon: Printer,
    title: 'Printers, Monitors & IT Equipment',
    badge: 'Office',
    items: ['Printers', 'Monitors', 'Scanners', 'Projectors']
  },
  {
    icon: Home,
    title: 'Home Appliance Parts & Machines',
    badge: 'Complete Range',
    items: ['Spare Parts', 'Accessories', 'Tools', 'Components']
  }
];

export function ProductsSection() {
  return (
    <section id="products" className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            🛒 Products & Spare Parts Available
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quality products and genuine spare parts for all your technical needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-soft transition-all duration-300 hover:-translate-y-1 border-border/50 relative overflow-hidden"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-secondary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {product.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-base leading-tight">
                    {product.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1.5">
                    {product.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for?
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            Contact us for custom requirements
          </a>
        </div>
      </div>
    </section>
  );
}
