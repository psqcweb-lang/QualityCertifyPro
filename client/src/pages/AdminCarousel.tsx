import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, GripVertical, Upload } from "lucide-react";
import type { CarouselSlide, InsertCarouselSlide } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function AdminCarousel() {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<CarouselSlide | null>(null);
  const [formData, setFormData] = useState<InsertCarouselSlide>({
    image: "",
    title: "",
    subtitle: "",
    order: 0,
    active: true,
  });

  const { data: slides = [], isLoading } = useQuery<CarouselSlide[]>({
    queryKey: ["/api/admin/carousel-slides"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertCarouselSlide) => {
      return apiRequest("POST", "/api/admin/carousel-slides", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/carousel-slides"] });
      queryClient.invalidateQueries({ queryKey: ["/api/carousel-slides"] });
      toast({
        title: "Success",
        description: "Carousel slide created successfully",
      });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create carousel slide",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertCarouselSlide> }) => {
      return apiRequest("PUT", `/api/admin/carousel-slides/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/carousel-slides"] });
      queryClient.invalidateQueries({ queryKey: ["/api/carousel-slides"] });
      toast({
        title: "Success",
        description: "Carousel slide updated successfully",
      });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update carousel slide",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/admin/carousel-slides/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/carousel-slides"] });
      queryClient.invalidateQueries({ queryKey: ["/api/carousel-slides"] });
      toast({
        title: "Success",
        description: "Carousel slide deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete carousel slide",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      image: "",
      title: "",
      subtitle: "",
      order: 0,
      active: true,
    });
    setEditingSlide(null);
  };

  const handleOpenDialog = (slide?: CarouselSlide) => {
    if (slide) {
      setEditingSlide(slide);
      setFormData({
        image: slide.image,
        title: slide.title,
        subtitle: slide.subtitle,
        order: slide.order,
        active: slide.active,
      });
    } else {
      resetForm();
      setFormData({
        ...formData,
        order: slides.length,
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSlide) {
      updateMutation.mutate({ id: editingSlide.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this slide?")) {
      deleteMutation.mutate(id);
    }
  };

  const toggleActive = (slide: CarouselSlide) => {
    updateMutation.mutate({
      id: slide.id,
      data: { active: !slide.active },
    });
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Hero Carousel</h1>
          <p className="text-muted-foreground">
            Manage hero carousel slides for the homepage
          </p>
        </div>
        <Button
          onClick={() => handleOpenDialog()}
          className="gap-2"
          data-testid="button-add-slide"
        >
          <Plus className="h-4 w-4" />
          Add Slide
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="h-32 bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : slides.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No carousel slides yet</p>
            <Button onClick={() => handleOpenDialog()} variant="outline">
              Create your first slide
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {slides.map((slide) => (
            <Card key={slide.id} data-testid={`card-slide-${slide.id}`}>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="flex items-center">
                    <GripVertical className="h-5 w-5 text-muted-foreground" />
                  </div>
                  
                  <div
                    className="w-48 h-32 rounded-md bg-muted overflow-hidden flex-shrink-0"
                    style={{
                      backgroundImage: `url(${slide.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-1 line-clamp-1" data-testid={`text-slide-title-${slide.id}`}>
                      {slide.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid={`text-slide-subtitle-${slide.id}`}>
                      {slide.subtitle}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Order: {slide.order}</span>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={slide.active}
                          onCheckedChange={() => toggleActive(slide)}
                          data-testid={`switch-active-${slide.id}`}
                        />
                        <span>{slide.active ? "Active" : "Inactive"}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => handleOpenDialog(slide)}
                      data-testid={`button-edit-${slide.id}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => handleDelete(slide.id)}
                      data-testid={`button-delete-${slide.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingSlide ? "Edit Slide" : "Add New Slide"}
            </DialogTitle>
            <DialogDescription>
              {editingSlide
                ? "Update the carousel slide details"
                : "Create a new carousel slide for the homepage hero"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Background Image</Label>
              <div className="flex flex-col gap-2">
                {formData.image && (
                  <div className="relative w-full h-32 rounded-md overflow-hidden border">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760}
                  allowedFileTypes={['image/*']}
                  onGetUploadParameters={async () => {
                    const response = await fetch('/api/objects/upload', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                    });
                    const data = await response.json();
                    return {
                      method: 'PUT' as const,
                      url: data.uploadURL,
                    };
                  }}
                  onComplete={async (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
                    if (result.successful && result.successful.length > 0) {
                      const uploadURL = result.successful[0].uploadURL;
                      const response = await fetch('/api/carousel-images', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ imageURL: uploadURL }),
                      });
                      const data = await response.json();
                      setFormData({ ...formData, image: data.objectPath });
                      toast({
                        title: "Success",
                        description: "Image uploaded successfully",
                      });
                    }
                  }}
                  buttonVariant="outline"
                  buttonClassName="w-full"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {formData.image ? "Replace Image" : "Upload Image"}
                </ObjectUploader>
                <p className="text-xs text-muted-foreground">
                  Upload a background image (max 10MB, JPG/PNG recommended)
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Excellence in Quality Certification Services"
                required
                data-testid="input-title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subtitle">Subtitle</Label>
              <Textarea
                id="subtitle"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                placeholder="Empowering businesses worldwide..."
                rows={3}
                required
                data-testid="input-subtitle"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="order">Display Order</Label>
                <Input
                  id="order"
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                  min="0"
                  required
                  data-testid="input-order"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="active">Active</Label>
                <div className="flex items-center gap-2 h-9">
                  <Switch
                    id="active"
                    checked={formData.active}
                    onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
                    data-testid="switch-active-form"
                  />
                  <span className="text-sm">{formData.active ? "Yes" : "No"}</span>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                data-testid="button-submit"
              >
                {createMutation.isPending || updateMutation.isPending
                  ? "Saving..."
                  : editingSlide
                  ? "Update Slide"
                  : "Create Slide"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
