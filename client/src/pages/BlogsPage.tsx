import { useState } from "react";
import BlogCard from "@/components/BlogCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import isoImage from "@assets/generated_images/ISO_certification_badge_6463d39e.png";
import trainingImage from "@assets/generated_images/Training_services_image_474ecb21.png";
import auditImage from "@assets/generated_images/Audit_services_image_5101c3ea.png";
import consultingImage from "@assets/generated_images/Consulting_services_image_1e333e3b.png";

const mockBlogs = [
  {
    id: "1",
    title: "Getting Started with ISO 9001 Certification",
    excerpt: "Learn the essential steps to achieve ISO 9001 certification for your business and improve your quality management systems.",
    category: "ISO Certification",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    image: isoImage,
  },
  {
    id: "2",
    title: "Quality Management Best Practices for 2025",
    excerpt: "Discover the latest trends and best practices in quality management that leading organizations are implementing this year.",
    category: "Quality Management",
    date: "Jan 10, 2025",
    readTime: "7 min read",
    image: trainingImage,
  },
  {
    id: "3",
    title: "Internal Audit: A Complete Guide",
    excerpt: "Master the art of conducting effective internal audits with our comprehensive guide covering preparation, execution, and reporting.",
    category: "Auditing",
    date: "Jan 5, 2025",
    readTime: "6 min read",
    image: auditImage,
  },
  {
    id: "4",
    title: "Implementing Continuous Improvement Programs",
    excerpt: "A step-by-step approach to establishing and maintaining effective continuous improvement initiatives in your organization.",
    category: "Process Improvement",
    date: "Dec 28, 2024",
    readTime: "8 min read",
    image: consultingImage,
  },
  {
    id: "5",
    title: "ISO 14001: Environmental Management Systems",
    excerpt: "Understanding the requirements and benefits of ISO 14001 certification for environmental management excellence.",
    category: "ISO Certification",
    date: "Dec 20, 2024",
    readTime: "6 min read",
    image: isoImage,
  },
  {
    id: "6",
    title: "Risk-Based Thinking in Quality Management",
    excerpt: "How to integrate risk-based thinking into your quality management system for better decision-making and outcomes.",
    category: "Quality Management",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    image: trainingImage,
  },
];

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", ...Array.from(new Set(mockBlogs.map(blog => blog.category)))];

  const filteredBlogs = mockBlogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted/30 py-12 border-b">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Blog & Insights
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Expert advice, industry insights, and practical guides for quality management professionals
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search articles..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-blogs"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-[200px]" data-testid="select-category">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category} data-testid={`option-category-${category}`}>
                  {category === "all" ? "All Categories" : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} {...blog} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground" data-testid="text-no-results">
              No articles found matching your criteria.
            </p>
            <Button
              variant="outline"
              className="mt-4 hover-elevate"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
