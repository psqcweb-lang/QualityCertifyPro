import { type User, type InsertUser, type CarouselSlide, type InsertCarouselSlide } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllCarouselSlides(): Promise<CarouselSlide[]>;
  getActiveCarouselSlides(): Promise<CarouselSlide[]>;
  getCarouselSlide(id: string): Promise<CarouselSlide | undefined>;
  createCarouselSlide(slide: InsertCarouselSlide): Promise<CarouselSlide>;
  updateCarouselSlide(id: string, slide: Partial<InsertCarouselSlide>): Promise<CarouselSlide | undefined>;
  deleteCarouselSlide(id: string): Promise<boolean>;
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

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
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
}

export const storage = new MemStorage();
