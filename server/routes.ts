import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCarouselSlideSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Public routes - get active carousel slides
  app.get("/api/carousel-slides", async (req, res) => {
    try {
      const slides = await storage.getActiveCarouselSlides();
      res.json(slides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch carousel slides" });
    }
  });

  // Admin routes - manage carousel slides
  app.get("/api/admin/carousel-slides", async (req, res) => {
    try {
      const slides = await storage.getAllCarouselSlides();
      res.json(slides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch carousel slides" });
    }
  });

  app.post("/api/admin/carousel-slides", async (req, res) => {
    try {
      const validatedData = insertCarouselSlideSchema.parse(req.body);
      const slide = await storage.createCarouselSlide(validatedData);
      res.status(201).json(slide);
    } catch (error) {
      res.status(400).json({ error: "Invalid carousel slide data" });
    }
  });

  app.put("/api/admin/carousel-slides/:id", async (req, res) => {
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

  app.delete("/api/admin/carousel-slides/:id", async (req, res) => {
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

  const httpServer = createServer(app);

  return httpServer;
}
