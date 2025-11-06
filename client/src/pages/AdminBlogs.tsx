import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const mockBlogs = [
  { id: "1", title: "Getting Started with ISO 9001", category: "ISO Certification", status: "Published", date: "2025-01-15" },
  { id: "2", title: "Quality Management Best Practices", category: "Quality Management", status: "Published", date: "2025-01-10" },
  { id: "3", title: "Internal Audit Guide", category: "Auditing", status: "Draft", date: "2025-01-05" },
];

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState(mockBlogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<any>(null);

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    console.log(`Delete blog ${id}`);
    setBlogs(blogs.filter(b => b.id !== id));
  };

  const handleEdit = (blog: any) => {
    console.log(`Edit blog ${blog.id}`);
    setEditingBlog(blog);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    console.log("Save blog", editingBlog);
    setIsDialogOpen(false);
    setEditingBlog(null);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Blog Management
          </h1>
          <p className="text-muted-foreground">
            Create, edit, and manage blog posts
          </p>
        </div>
        <Button
          className="gap-2"
          onClick={() => {
            setEditingBlog({ title: "", category: "", status: "Draft" });
            setIsDialogOpen(true);
          }}
          data-testid="button-create-blog"
        >
          <Plus className="h-4 w-4" />
          New Post
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search blog posts..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-blogs"
          />
        </div>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBlogs.map((blog) => (
              <TableRow key={blog.id} data-testid={`row-blog-${blog.id}`}>
                <TableCell className="font-medium" data-testid={`text-blog-title-${blog.id}`}>{blog.title}</TableCell>
                <TableCell data-testid={`text-blog-category-${blog.id}`}>{blog.category}</TableCell>
                <TableCell>
                  <Badge
                    variant={blog.status === "Published" ? "default" : "secondary"}
                    data-testid={`badge-status-${blog.id}`}
                  >
                    {blog.status}
                  </Badge>
                </TableCell>
                <TableCell data-testid={`text-blog-date-${blog.id}`}>{blog.date}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(blog)}
                      className="hover-elevate"
                      data-testid={`button-edit-${blog.id}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(blog.id)}
                      className="hover-elevate text-destructive"
                      data-testid={`button-delete-${blog.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent data-testid="dialog-blog-editor">
          <DialogHeader>
            <DialogTitle>{editingBlog?.id ? "Edit Blog Post" : "Create New Post"}</DialogTitle>
            <DialogDescription>
              Fill in the details for your blog post
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Enter blog title"
                value={editingBlog?.title || ""}
                onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                data-testid="input-blog-title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                placeholder="Enter category"
                value={editingBlog?.category || ""}
                onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                data-testid="input-blog-category"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                placeholder="Write your blog content..."
                className="min-h-[200px]"
                data-testid="textarea-blog-content"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} data-testid="button-cancel">
              Cancel
            </Button>
            <Button onClick={handleSave} data-testid="button-save">
              Save Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
