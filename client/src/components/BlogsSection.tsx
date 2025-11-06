import { Button } from "@/components/ui/button";
import BlogCard from "./BlogCard";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import isoImage from "@assets/generated_images/ISO_certification_badge_6463d39e.png";
import trainingImage from "@assets/generated_images/Training_services_image_474ecb21.png";
import auditImage from "@assets/generated_images/Audit_services_image_5101c3ea.png";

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
];

export default function BlogsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
              Latest Insights
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay updated with quality management trends and tips
            </p>
          </div>
          <Link href="/blogs">
            <a data-testid="link-view-all-blogs">
              <Button variant="outline" className="gap-2 hover-elevate hidden sm:flex">
                View All Posts
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockBlogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/blogs">
            <a data-testid="link-view-all-blogs-mobile">
              <Button variant="outline" className="gap-2 hover-elevate">
                View All Posts
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}
