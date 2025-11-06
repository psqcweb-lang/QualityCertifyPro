import BlogCard from "../BlogCard";
import isoImage from "@assets/generated_images/ISO_certification_badge_6463d39e.png";

export default function BlogCardExample() {
  return (
    <div className="max-w-sm">
      <BlogCard
        id="1"
        title="Getting Started with ISO 9001 Certification"
        excerpt="Learn the essential steps to achieve ISO 9001 certification for your business and improve your quality management systems."
        category="ISO Certification"
        date="Jan 15, 2025"
        readTime="5 min read"
        image={isoImage}
      />
    </div>
  );
}
