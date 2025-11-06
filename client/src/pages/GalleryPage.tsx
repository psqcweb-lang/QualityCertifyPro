import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  { id: "7", url: isoImage, title: "ISO Workshop", category: "Training" },
  { id: "8", url: trainingImage, title: "Professional Development", category: "Training" },
  { id: "9", url: auditImage, title: "Internal Audit", category: "Audits" },
  { id: "10", url: consultingImage, title: "Strategy Session", category: "Consulting" },
  { id: "11", url: heroImage, title: "Certification Award", category: "Certifications" },
  { id: "12", url: isoImage, title: "Quality Badge", category: "Standards" },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ["all", ...Array.from(new Set(mockGalleryImages.map(img => img.category)))];

  const filteredImages = selectedCategory === "all"
    ? mockGalleryImages
    : mockGalleryImages.filter(img => img.category === selectedCategory);

  return (
    <>
      <div className="min-h-screen bg-background">
        <div className="bg-muted/30 py-12 border-b">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore our certification projects, training sessions, and success stories
            </p>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer hover-elevate"
                onClick={() => setSelectedCategory(category)}
                data-testid={`badge-category-${category}`}
              >
                {category === "all" ? "All" : category}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="aspect-square overflow-hidden rounded-md bg-muted hover-elevate cursor-pointer relative group"
                onClick={() => setSelectedImage(image.url)}
                data-testid={`image-gallery-${image.id}`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-medium text-center px-4">{image.title}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground" data-testid="text-no-images">
                No images found in this category.
              </p>
            </div>
          )}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="modal-image-preview"
        >
          <Button
            variant="outline"
            className="absolute top-4 right-4 hover-elevate"
            onClick={() => setSelectedImage(null)}
            data-testid="button-close-preview"
          >
            Close
          </Button>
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
