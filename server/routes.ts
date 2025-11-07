import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCarouselSlideSchema } from "@shared/schema";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);

  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Public routes - get active carousel slides
  app.get("/api/carousel-slides", async (req, res) => {
    try {
      const slides = await storage.getActiveCarouselSlides();
      res.json(slides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch carousel slides" });
    }
  });

  // Admin routes - manage carousel slides (protected)
  app.get("/api/admin/carousel-slides", isAuthenticated, async (req, res) => {
    try {
      const slides = await storage.getAllCarouselSlides();
      res.json(slides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch carousel slides" });
    }
  });

  app.post("/api/admin/carousel-slides", isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertCarouselSlideSchema.parse(req.body);
      const slide = await storage.createCarouselSlide(validatedData);
      res.status(201).json(slide);
    } catch (error) {
      res.status(400).json({ error: "Invalid carousel slide data" });
    }
  });

  app.put("/api/admin/carousel-slides/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertCarouselSlideSchema.partial().parse(req.body);
      const slide = await storage.updateCarouselSlide(id, validatedData);
      
      if (!slide) {
        return res.status(404).json({ error: "Carousel slide not found" });
      }
      
      res.json(slide);
    } catch (error) {
      res.status(400).json({ error: "Invalid carousel slide data" });
    }
  });

  app.delete("/api/admin/carousel-slides/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteCarouselSlide(id);
      
      if (!success) {
        return res.status(404).json({ error: "Carousel slide not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete carousel slide" });
    }
  });

  // Object storage routes
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    const objectStorageService = new ObjectStorageService();
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/objects/:objectPath(*)", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(
        req.path,
      );
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error checking object access:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  app.post("/api/objects/upload", isAuthenticated, async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    const uploadURL = await objectStorageService.getObjectEntityUploadURL();
    res.json({ uploadURL });
  });

  app.put("/api/carousel-images", isAuthenticated, async (req, res) => {
    if (!req.body.imageURL) {
      return res.status(400).json({ error: "imageURL is required" });
    }

    try {
      const objectStorageService = new ObjectStorageService();
      const objectPath = objectStorageService.normalizeObjectEntityPath(
        req.body.imageURL,
      );

      res.status(200).json({
        objectPath: objectPath,
      });
    } catch (error) {
      console.error("Error setting carousel image:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
