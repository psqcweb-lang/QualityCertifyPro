import { type User, type UpsertUser, type CarouselSlide, type InsertCarouselSlide, type Service, type InsertService, users, services } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  getAllCarouselSlides(): Promise<CarouselSlide[]>;
  getActiveCarouselSlides(): Promise<CarouselSlide[]>;
  getCarouselSlide(id: string): Promise<CarouselSlide | undefined>;
  createCarouselSlide(slide: InsertCarouselSlide): Promise<CarouselSlide>;
  updateCarouselSlide(id: string, slide: Partial<InsertCarouselSlide>): Promise<CarouselSlide | undefined>;
  deleteCarouselSlide(id: string): Promise<boolean>;
  
  getAllServices(): Promise<Service[]>;
  getActiveServices(): Promise<Service[]>;
  getServicesByCategory(category: string): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private carouselSlides: Map<string, CarouselSlide>;

  constructor() {
    this.users = new Map();
    this.carouselSlides = new Map();
    this.initializeDefaultSlides();
  }

  private initializeDefaultSlides() {
    const defaultSlide: CarouselSlide = {
      id: randomUUID(),
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070",
      title: "Excellence in Quality Certification Services",
      subtitle: "Empowering businesses worldwide with ISO certification, comprehensive training, and expert quality management consulting.",
      order: 0,
      active: true,
    };
    this.carouselSlides.set(defaultSlide.id, defaultSlide);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getAllUsers(): Promise<User[]> {
    // Use database instead of in-memory storage for users
    try {
      return await db.select().from(users);
    } catch (error) {
      console.error('Error fetching users from database:', error);
      return Array.from(this.users.values());
    }
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id!);
    const user: User = {
      id: userData.id || randomUUID(),
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      createdAt: existingUser?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async getAllCarouselSlides(): Promise<CarouselSlide[]> {
    return Array.from(this.carouselSlides.values()).sort((a, b) => a.order - b.order);
  }

  async getActiveCarouselSlides(): Promise<CarouselSlide[]> {
    return Array.from(this.carouselSlides.values())
      .filter(slide => slide.active)
      .sort((a, b) => a.order - b.order);
  }

  async getCarouselSlide(id: string): Promise<CarouselSlide | undefined> {
    return this.carouselSlides.get(id);
  }

  async createCarouselSlide(insertSlide: InsertCarouselSlide): Promise<CarouselSlide> {
    const id = randomUUID();
    const slide: CarouselSlide = { 
      id,
      image: insertSlide.image,
      title: insertSlide.title,
      subtitle: insertSlide.subtitle,
      order: insertSlide.order ?? 0,
      active: insertSlide.active ?? true,
    };
    this.carouselSlides.set(id, slide);
    return slide;
  }

  async updateCarouselSlide(id: string, updates: Partial<InsertCarouselSlide>): Promise<CarouselSlide | undefined> {
    const slide = this.carouselSlides.get(id);
    if (!slide) return undefined;
    
    const updatedSlide = { ...slide, ...updates };
    this.carouselSlides.set(id, updatedSlide);
    return updatedSlide;
  }

  async deleteCarouselSlide(id: string): Promise<boolean> {
    return this.carouselSlides.delete(id);
  }

  async getAllServices(): Promise<Service[]> {
    try {
      return await db.select().from(services).orderBy(services.order);
    } catch (error) {
      console.error('Error fetching services from database:', error);
      return [];
    }
  }

  async getActiveServices(): Promise<Service[]> {
    try {
      return await db.select().from(services).where(eq(services.active, true)).orderBy(services.order);
    } catch (error) {
      console.error('Error fetching active services:', error);
      return [];
    }
  }

  async getServicesByCategory(category: string): Promise<Service[]> {
    try {
      return await db.select().from(services).where(eq(services.category, category)).orderBy(services.order);
    } catch (error) {
      console.error('Error fetching services by category:', error);
      return [];
    }
  }

  async getService(id: string): Promise<Service | undefined> {
    try {
      const result = await db.select().from(services).where(eq(services.id, id)).limit(1);
      return result[0];
    } catch (error) {
      console.error('Error fetching service:', error);
      return undefined;
    }
  }

  async createService(insertService: InsertService): Promise<Service> {
    try {
      const result = await db.insert(services).values(insertService).returning();
      return result[0];
    } catch (error) {
      console.error('Error creating service:', error);
      throw error;
    }
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service | undefined> {
    try {
      const result = await db.update(services).set(updates).where(eq(services.id, id)).returning();
      return result[0];
    } catch (error) {
      console.error('Error updating service:', error);
      return undefined;
    }
  }

  async deleteService(id: string): Promise<boolean> {
    try {
      await db.delete(services).where(eq(services.id, id));
      return true;
    } catch (error) {
      console.error('Error deleting service:', error);
      return false;
    }
  }
}

export const storage = new MemStorage();
