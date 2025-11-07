import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Award, FileCheck, CheckCircle, Star, Briefcase } from "lucide-react";
import type { Service } from "@shared/schema";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: Shield,
  award: Award,
  "file-check": FileCheck,
  "check-circle": CheckCircle,
  star: Star,
  briefcase: Briefcase,
};

const categoryInfo: Record<string, { title: string; description: string; icon: React.ComponentType<{ className?: string }> }> = {
  "iso-certification": {
    title: "ISO Certifications",
    description: "Internationally recognized standards that demonstrate your commitment to quality, safety, and environmental management.",
    icon: Shield,
  },
  "accreditation": {
    title: "Accreditation Advisory Services",
    description: "Expert guidance to help educational institutions achieve and maintain prestigious accreditation standards.",
    icon: Award,
  },
  "consulting": {
    title: "Consulting Services",
    description: "Professional consulting services to enhance your organization's quality management systems and operational excellence.",
    icon: FileCheck,
  },
};

export default function ServicesPage() {
  const { data: services = [], isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const groupedServices = services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, Service[]>);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/10 to-background py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-4" data-testid="text-page-title">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive quality management and certification solutions tailored to your organization's needs
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6">
          {isLoading ? (
            <div className="grid gap-16">
              {[1, 2].map((i) => (
                <div key={i} className="space-y-6">
                  <div className="h-8 w-64 bg-muted animate-pulse rounded" />
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((j) => (
                      <Card key={j}>
                        <CardHeader>
                          <div className="h-6 w-full bg-muted animate-pulse rounded" />
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="h-4 w-full bg-muted animate-pulse rounded" />
                            <div className="h-4 w-full bg-muted animate-pulse rounded" />
                            <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No services available at the moment. Please check back later.
              </p>
            </div>
          ) : (
            <div className="space-y-16">
              {Object.entries(groupedServices).map(([category, categoryServices]) => {
                const info = categoryInfo[category];
                if (!info) return null;

                const CategoryIcon = info.icon;

                return (
                  <div key={category} data-testid={`section-${category}`}>
                    <div className="mb-8">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <CategoryIcon className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight" data-testid={`text-category-${category}`}>
                          {info.title}
                        </h2>
                      </div>
                      <p className="text-muted-foreground text-lg max-w-3xl">
                        {info.description}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryServices.map((service) => {
                        const ServiceIcon = iconMap[service.icon] || Shield;
                        
                        return (
                          <Card 
                            key={service.id} 
                            className="hover-elevate transition-all duration-200"
                            data-testid={`card-service-${service.id}`}
                          >
                            <CardHeader>
                              <div className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                                  <ServiceIcon className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <CardTitle className="text-lg leading-tight" data-testid={`text-service-title-${service.id}`}>
                                    {service.title}
                                  </CardTitle>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <CardDescription className="text-sm leading-relaxed" data-testid={`text-service-description-${service.id}`}>
                                {service.description}
                              </CardDescription>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact us today to discuss how our services can help your organization achieve excellence in quality management and certification.
            </p>
            <a
              href="mailto:spqualitysystems@gmail.com"
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-3 text-base font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="button-contact"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
