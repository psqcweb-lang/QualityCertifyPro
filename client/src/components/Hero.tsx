import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@assets/generated_images/Quality_certification_hero_image_574c4305.png";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Excellence in Quality Certification Services
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            Empowering businesses worldwide with ISO certification, comprehensive training, and expert quality management consulting.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <Button
              size="lg"
              variant="default"
              className="gap-2"
              data-testid="button-get-certified"
            >
              Get Certified
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 text-white">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-sm" data-testid="text-stat-clients">500+ Certified Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-sm" data-testid="text-stat-years">15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-sm" data-testid="text-stat-success">98% Success Rate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
