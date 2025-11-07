import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCarouselSlideSchema, insertServiceSchema } from "@shared/schema";
import { createAuthProvider, createStorageProvider } from "./providers/factory";
import { getSession } from "./session";
import { config } from "./config";

const authProvider = createAuthProvider();
const storageProvider = createStorageProvider();

export async function registerRoutes(app: Express): Promise<Server> {
  if (config.session.trustProxy) {
    app.set("trust proxy", 1);
  }
  
  app.use(getSession());
  await authProvider.initialize(app);
  await storageProvider.initialize();

  app.get('/api/user', (req, res) => {
    authProvider.checkAuthStatus(req, res);
  });

  app.get('/api/login', (req, res, next) => {
    if (config.auth.provider === 'replit') {
      authProvider.handleLogin(req, res, next);
    } else {
      res.status(405).json({ 
        error: 'Method not allowed',
        message: 'Please POST credentials to /api/login or visit /login page'
      });
    }
  });

  app.post('/api/login', (req, res, next) => {
    authProvider.handleLogin(req, res, next);
  });

  app.get('/api/callback', (req, res, next) => {
    authProvider.handleCallback(req, res, next);
  });

  app.get('/api/logout', (req, res) => {
    authProvider.handleLogout(req, res);
  });

  app.post('/api/logout', (req, res) => {
    req.logout(() => {
      res.json({ success: true });
    });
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
  app.get("/api/admin/carousel-slides", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    try {
      const slides = await storage.getAllCarouselSlides();
      res.json(slides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch carousel slides" });
    }
  });

  app.post("/api/admin/carousel-slides", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    try {
      const validatedData = insertCarouselSlideSchema.parse(req.body);
      const slide = await storage.createCarouselSlide(validatedData);
      res.status(201).json(slide);
    } catch (error) {
      res.status(400).json({ error: "Invalid carousel slide data" });
    }
  });

  app.put("/api/admin/carousel-slides/:id", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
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

  app.delete("/api/admin/carousel-slides/:id", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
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
  app.post("/api/objects/upload", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    try {
      const result = await storageProvider.generateUploadUrl(
        req.body.filename || 'upload',
        req.body.contentType || 'application/octet-stream',
        true
      );
      res.json({ uploadURL: result.uploadUrl, key: result.key });
    } catch (error) {
      console.error("Error generating upload URL:", error);
      res.status(500).json({ error: "Failed to generate upload URL" });
    }
  });

  app.post("/api/carousel-images", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    if (!req.body.imageURL) {
      return res.status(400).json({ error: "imageURL is required" });
    }

    try {
      const result = await storageProvider.normalizePath(req.body.imageURL);
      
      if (storageProvider.setPublicRead) {
        await storageProvider.setPublicRead(result.normalizedPath);
      }

      res.status(200).json({
        objectPath: result.normalizedPath,
      });
    } catch (error) {
      console.error("Error normalizing image path:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Public routes - get active services
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getActiveServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  // Admin routes - manage services (protected)
  app.get("/api/admin/services", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.post("/api/admin/services", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    try {
      const validatedData = insertServiceSchema.parse(req.body);
      const service = await storage.createService(validatedData);
      res.status(201).json(service);
    } catch (error) {
      console.error("Error creating service:", error);
      res.status(400).json({ error: "Invalid service data" });
    }
  });

  app.put("/api/admin/services/:id", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertServiceSchema.partial().parse(req.body);
      const service = await storage.updateService(id, validatedData);
      
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      
      res.json(service);
    } catch (error) {
      console.error("Error updating service:", error);
      res.status(400).json({ error: "Invalid service data" });
    }
  });

  app.delete("/api/admin/services/:id", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteService(id);
      
      if (!success) {
        return res.status(404).json({ error: "Service not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete service" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
