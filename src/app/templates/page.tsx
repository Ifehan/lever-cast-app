'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LayoutTemplate, Briefcase, User, Megaphone } from "lucide-react"
import { mockTemplates } from "@/lib/mockData"

export default function TemplatesPage() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'business':
        return <Briefcase className="h-4 w-4" />
      case 'personal':
        return <User className="h-4 w-4" />
      case 'marketing':
        return <Megaphone className="h-4 w-4" />
      case 'announcement':
        return <LayoutTemplate className="h-4 w-4" />
      default:
        return <LayoutTemplate className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'business':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20'
      case 'personal':
        return 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20'
      case 'marketing':
        return 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20'
      case 'announcement':
        return 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20'
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Content Templates</h1>
        <p className="text-muted-foreground mt-1">
          Choose from pre-built templates to format your content perfectly
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {getCategoryIcon(template.category)}
                    {template.name}
                  </CardTitle>
                  <Badge 
                    variant="outline" 
                    className={getCategoryColor(template.category)}
                  >
                    {template.category.charAt(0).toUpperCase() + template.category.slice(1)}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {template.description}
                </p>
                <div className="bg-muted/50 p-3 rounded-md">
                  <p className="text-xs text-muted-foreground font-mono">
                    {template.prompt}
                  </p>
                </div>
                <Button className="w-full" variant="outline">
                  Use Template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="text-center py-8">
          <LayoutTemplate className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h3 className="text-lg font-semibold mb-2">Need a Custom Template?</h3>
          <p className="text-muted-foreground mb-4">
            Create your own template or request a new one from our team
          </p>
          <Button>
            Create Custom Template
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}