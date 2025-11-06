import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import heroImage from "@assets/generated_images/Quality_certification_hero_image_574c4305.png";
import isoImage from "@assets/generated_images/ISO_certification_badge_6463d39e.png";
import trainingImage from "@assets/generated_images/Training_services_image_474ecb21.png";
import auditImage from "@assets/generated_images/Audit_services_image_5101c3ea.png";
import consultingImage from "@assets/generated_images/Consulting_services_image_1e333e3b.png";

const mockGalleryImages = [
  { id: "1", url: heroImage, title: "Certification Process", category: "Certifications" },
  { id: "2", url: isoImage, title: "ISO Standards", category: "Standards" },
  { id: "3", url: trainingImage, title: "Training Session", category: "Training" },
  { id: "4", url: auditImage, title: "Quality Audit", category: "Audits" },
  { id: "5", url: consultingImage, title: "Consulting Services", category: "Consulting" },
  { id: "6", url: heroImage, title: "Team Meeting", category: "Events" },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
                Gallery
              </h2>
              <p className="text-lg text-muted-foreground">
                Explore our projects and success stories
              </p>
            </div>
            <Link href="/gallery">
              <a data-testid="link-view-gallery">
                <Button variant="outline" className="gap-2 hover-elevate hidden sm:flex">
                  View Gallery
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {mockGalleryImages.map((image) => (
              <div
                key={image.id}
                className="aspect-square overflow-hidden rounded-md bg-muted hover-elevate cursor-pointer"
                onClick={() => setSelectedImage(image.url)}
                data-testid={`image-gallery-${image.id}`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/gallery">
              <a data-testid="link-view-gallery-mobile">
                <Button variant="outline" className="gap-2 hover-elevate">
                  View Gallery
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="modal-image-preview"
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  );
}
