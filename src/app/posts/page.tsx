'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Linkedin, Twitter, Edit, Trash2, Eye } from "lucide-react"
import { mockPosts } from "@/lib/mockData"

export default function PostsPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20'
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20'
      case 'draft':
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20'
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Recent Posts</h1>
        <p className="text-muted-foreground mt-1">
          Manage and track all your social media content
        </p>
      </div>

      <div className="grid gap-4">
        {mockPosts.map((post) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="outline" 
                      className={getStatusColor(post.status)}
                    >
                      {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {post.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {post.platforms.includes('linkedin') && (
                    <Linkedin className="h-4 w-4 text-blue-600" />
                  )}
                  {post.platforms.includes('twitter') && (
                    <Twitter className="h-4 w-4 text-blue-400" />
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt="Post"
                    className="w-full h-32 object-cover rounded-md"
                  />
                )}
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {post.content}
                </p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                  {post.status === 'draft' && (
                    <Button size="sm" className="ml-auto">
                      Publish
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {mockPosts.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-muted-foreground">
              No posts yet. Create your first post to get started!
            </p>
            <Button className="mt-4">Create New Post</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}