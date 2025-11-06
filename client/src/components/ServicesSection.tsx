import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, BookOpen, ClipboardCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import isoImage from "@assets/generated_images/ISO_certification_badge_6463d39e.png";
import trainingImage from "@assets/generated_images/Training_services_image_474ecb21.png";
import auditImage from "@assets/generated_images/Audit_services_image_5101c3ea.png";
import consultingImage from "@assets/generated_images/Consulting_services_image_1e333e3b.png";

const services = [
  {
    icon: Award,
    title: "ISO Certification",
    description: "Complete ISO certification support including 9001, 14001, 45001, and more. Streamlined process from gap analysis to certification.",
    image: isoImage,
  },
  {
    icon: BookOpen,
    title: "Training Programs",
    description: "Comprehensive training courses for quality management systems, auditing skills, and continuous improvement methodologies.",
    image: trainingImage,
  },
  {
    icon: ClipboardCheck,
    title: "Quality Audits",
    description: "Professional internal and external audits to ensure compliance and identify improvement opportunities in your systems.",
    image: auditImage,
  },
  {
    icon: Users,
    title: "Consulting Services",
    description: "Expert consulting for quality management implementation, process optimization, and continuous improvement initiatives.",
    image: consultingImage,
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive quality management solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover-elevate overflow-hidden" data-testid={`card-service-${index}`}>
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <CardTitle className="text-xl" data-testid={`text-service-title-${index}`}>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </CardDescription>
                  <Button variant="ghost" size="sm" className="hover-elevate" data-testid={`button-learn-more-${index}`}>
                    Learn More →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
