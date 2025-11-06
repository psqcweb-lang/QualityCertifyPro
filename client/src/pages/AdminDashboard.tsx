import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Image, Users, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Total Blog Posts",
    value: "24",
    description: "Published articles",
    icon: FileText,
    trend: "+3 this month",
  },
  {
    title: "Gallery Images",
    value: "156",
    description: "Total media files",
    icon: Image,
    trend: "+12 this month",
  },
  {
    title: "Page Views",
    value: "12.4K",
    description: "Last 30 days",
    icon: Users,
    trend: "+18% from last month",
  },
  {
    title: "Engagement Rate",
    value: "68%",
    description: "Avg. time on site",
    icon: TrendingUp,
    trend: "+5% from last month",
  },
];

export default function AdminDashboard() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your content management system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} data-testid={`card-stat-${index}`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid={`text-stat-value-${index}`}>{stat.value}</div>
                <p className="text-xs text-muted-foreground" data-testid={`text-stat-description-${index}`}>
                  {stat.description}
                </p>
                <p className="text-xs text-primary mt-1" data-testid={`text-stat-trend-${index}`}>
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates to your content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "Published blog post", title: "ISO 9001 Guide", time: "2 hours ago" },
                { action: "Uploaded image", title: "Training session photo", time: "5 hours ago" },
                { action: "Updated blog post", title: "Quality Management", time: "1 day ago" },
                { action: "Published blog post", title: "Internal Audit Guide", time: "2 days ago" },
              ].map((activity, index) => (
                <div key={index} className="flex justify-between items-start" data-testid={`activity-${index}`}>
                  <div>
                    <p className="text-sm font-medium" data-testid={`text-activity-action-${index}`}>{activity.action}</p>
                    <p className="text-sm text-muted-foreground" data-testid={`text-activity-title-${index}`}>{activity.title}</p>
                  </div>
                  <span className="text-xs text-muted-foreground" data-testid={`text-activity-time-${index}`}>{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded-md hover-elevate border" data-testid="button-new-blog">
                <p className="font-medium text-sm">Create New Blog Post</p>
                <p className="text-xs text-muted-foreground">Start writing a new article</p>
              </button>
              <button className="w-full text-left p-3 rounded-md hover-elevate border" data-testid="button-upload-image">
                <p className="font-medium text-sm">Upload Images</p>
                <p className="text-xs text-muted-foreground">Add photos to gallery</p>
              </button>
              <button className="w-full text-left p-3 rounded-md hover-elevate border" data-testid="button-view-analytics">
                <p className="font-medium text-sm">View Analytics</p>
                <p className="text-xs text-muted-foreground">Check detailed statistics</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
