import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";
import { Link } from "wouter";

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image?: string;
}

export default function BlogCard({ id, title, excerpt, category, date, readTime, image }: BlogCardProps) {
  return (
    <Link href={`/blogs/${id}`}>
      <a data-testid={`link-blog-${id}`}>
        <Card className="hover-elevate overflow-hidden h-full">
          {image && (
            <div className="aspect-video overflow-hidden bg-muted">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" data-testid={`badge-category-${id}`}>{category}</Badge>
            </div>
            <CardTitle className="text-xl line-clamp-2" data-testid={`text-blog-title-${id}`}>
              {title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="mb-4 line-clamp-3" data-testid={`text-blog-excerpt-${id}`}>
              {excerpt}
            </CardDescription>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span data-testid={`text-blog-date-${id}`}>{date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span data-testid={`text-blog-readtime-${id}`}>{readTime}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </a>
    </Link>
  );
}
