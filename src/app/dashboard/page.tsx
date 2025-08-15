'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Upload, Send, Image as ImageIcon, Linkedin, Twitter } from "lucide-react"
import { useState } from "react"

export default function DashboardPage() {
  const [content, setContent] = useState("")
  const [imageFile, setImageFile] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImageFile(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const mockLinkedInPreview = `🚀 Exciting news! Just launched my latest project and I'm thrilled to share the journey with you all.

${content || "This is where your formatted content will appear..."}

What started as a simple idea has evolved into something that could genuinely help entrepreneurs streamline their content creation process.

#Entrepreneurship #Innovation #ContentCreation #Startup`

  const mockTwitterPreview = `🚀 Just launched my latest project! ${content || "Your content will be formatted here..."} 

Excited to share this journey with everyone! 

#Entrepreneurship #Innovation`

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create New Post</h1>
        <p className="text-muted-foreground mt-1">
          Transform your ideas into engaging social media content
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content Input Section */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Your Raw Ideas
                </label>
                <Textarea
                  placeholder="Dump your content ideas here... The AI will help format them for different platforms!"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[200px] resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Upload Image (Optional)
                </label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted/50 transition-colors">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    {imageFile ? (
                      <div className="space-y-2">
                        <img
                          src={imageFile}
                          alt="Uploaded"
                          className="max-h-32 mx-auto rounded"
                        />
                        <p className="text-sm text-muted-foreground">
                          Click to change image
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload or drag and drop
                        </p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <Button className="w-full" size="lg">
                <Send className="h-4 w-4 mr-2" />
                Generate Content
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Preview Section */}
        <div className="space-y-4">
          {/* LinkedIn Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Linkedin className="h-5 w-5 text-blue-600" />
                LinkedIn Preview
                <Badge variant="secondary">Ready</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                    JE
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      John Entrepreneur
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      CEO at StartupCo • 1st
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      2h • 🌍
                    </p>
                  </div>
                </div>
                {imageFile && (
                  <img
                    src={imageFile}
                    alt="Post"
                    className="w-full rounded border"
                  />
                )}
                <div className="text-gray-900 dark:text-gray-100 whitespace-pre-wrap">
                  {mockLinkedInPreview}
                </div>
                <div className="flex items-center gap-4 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">👍 Like</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">💬 Comment</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">🔄 Repost</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">📤 Send</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button size="sm" className="flex-1">
                  <Linkedin className="h-4 w-4 mr-2" />
                  Publish
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Twitter Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Twitter className="h-5 w-5 text-blue-400" />
                Twitter Preview
                <Badge variant="secondary">Ready</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                    JE
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">
                        John Entrepreneur
                      </p>
                      <p className="text-gray-600 dark:text-gray-400">@johnent</p>
                      <span className="text-gray-500">·</span>
                      <p className="text-gray-500">2h</p>
                    </div>
                    <div className="text-gray-900 dark:text-gray-100 mt-1">
                      {mockTwitterPreview}
                    </div>
                    {imageFile && (
                      <img
                        src={imageFile}
                        alt="Post"
                        className="w-full rounded border mt-3"
                      />
                    )}
                    <div className="flex items-center justify-between mt-3 max-w-md">
                      <span className="text-gray-600 dark:text-gray-400">💬 12</span>
                      <span className="text-gray-600 dark:text-gray-400">🔄 5</span>
                      <span className="text-gray-600 dark:text-gray-400">❤️ 23</span>
                      <span className="text-gray-600 dark:text-gray-400">📤</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button size="sm" className="flex-1">
                  <Twitter className="h-4 w-4 mr-2" />
                  Publish
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}