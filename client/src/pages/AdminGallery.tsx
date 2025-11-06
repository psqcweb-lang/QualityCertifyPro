import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import heroImage from "@assets/generated_images/Quality_certification_hero_image_574c4305.png";
import isoImage from "@assets/generated_images/ISO_certification_badge_6463d39e.png";
import trainingImage from "@assets/generated_images/Training_services_image_474ecb21.png";
import auditImage from "@assets/generated_images/Audit_services_image_5101c3ea.png";

const mockImages = [
  { id: "1", url: heroImage, title: "Certification Process", category: "Certifications" },
  { id: "2", url: isoImage, title: "ISO Standards", category: "Standards" },
  { id: "3", url: trainingImage, title: "Training Session", category: "Training" },
  { id: "4", url: auditImage, title: "Quality Audit", category: "Audits" },
];

export default function AdminGallery() {
  const [images, setImages] = useState(mockImages);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredImages = images.filter(img =>
    img.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    console.log(`Delete image ${id}`);
    setImages(images.filter(img => img.id !== id));
  };

  const handleUpload = () => {
    console.log("Upload new image");
    setIsDialogOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Gallery Management
          </h1>
          <p className="text-muted-foreground">
            Upload and organize your images
          </p>
        </div>
        <Button
          className="gap-2"
          onClick={() => setIsDialogOpen(true)}
          data-testid="button-upload-image"
        >
          <Plus className="h-4 w-4" />
          Upload Image
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search images..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-images"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredImages.map((image) => (
          <div
            key={image.id}
            className="border rounded-md overflow-hidden hover-elevate"
            data-testid={`card-image-${image.id}`}
          >
            <div className="aspect-square bg-muted">
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-medium mb-1" data-testid={`text-image-title-${image.id}`}>{image.title}</h3>
              <Badge variant="secondary" className="mb-3" data-testid={`badge-category-${image.id}`}>
                {image.category}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 text-destructive hover-elevate"
                onClick={() => handleDelete(image.id)}
                data-testid={`button-delete-${image.id}`}
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent data-testid="dialog-upload-image">
          <DialogHeader>
            <DialogTitle>Upload Image</DialogTitle>
            <DialogDescription>
              Add a new image to your gallery
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="image-title">Title</Label>
              <Input
                id="image-title"
                placeholder="Enter image title"
                data-testid="input-image-title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image-category">Category</Label>
              <Input
                id="image-category"
                placeholder="Enter category"
                data-testid="input-image-category"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image-file">Image File</Label>
              <Input
                id="image-file"
                type="file"
                accept="image/*"
                data-testid="input-image-file"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} data-testid="button-cancel">
              Cancel
            </Button>
            <Button onClick={handleUpload} data-testid="button-upload">
              Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
