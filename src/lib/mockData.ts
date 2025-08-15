export interface Post {
  id: string
  title: string
  content: string
  platforms: ('linkedin' | 'twitter')[]
  status: 'draft' | 'pending' | 'published'
  createdAt: Date
  imageUrl?: string
}

export interface Template {
  id: string
  name: string
  description: string
  category: 'business' | 'personal' | 'marketing' | 'announcement'
  prompt: string
}

export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Product Launch Announcement',
    content: 'Excited to announce the launch of our new AI-powered content creation tool! This has been months in the making...',
    platforms: ['linkedin', 'twitter'],
    status: 'published',
    createdAt: new Date('2024-01-15'),
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop'
  },
  {
    id: '2',
    title: 'Entrepreneurship Insights',
    content: 'Key lessons I learned building my startup: 1) Validate early and often 2) Focus on customer problems 3) Build a strong team...',
    platforms: ['linkedin'],
    status: 'published',
    createdAt: new Date('2024-01-12'),
  },
  {
    id: '3',
    title: 'Industry Trends Discussion',
    content: 'The future of AI in content creation is here. What started as simple automation is now...',
    platforms: ['linkedin', 'twitter'],
    status: 'draft',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '4',
    title: 'Team Achievement',
    content: 'Proud moment: Our team just hit 10,000 users! Thank you to everyone who believed in our vision...',
    platforms: ['twitter'],
    status: 'pending',
    createdAt: new Date('2024-01-08'),
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop'
  },
  {
    id: '5',
    title: 'Thought Leadership',
    content: 'Why I believe remote work is the future of entrepreneurship. Here are 5 reasons...',
    platforms: ['linkedin'],
    status: 'published',
    createdAt: new Date('2024-01-05'),
  }
]

export const mockTemplates: Template[] = [
  {
    id: '1',
    name: 'Product Launch',
    description: 'Perfect for announcing new products or features',
    category: 'announcement',
    prompt: 'Create an engaging product launch post that highlights key benefits and generates excitement'
  },
  {
    id: '2',
    name: 'Thought Leadership',
    description: 'Share insights and establish authority in your field',
    category: 'business',
    prompt: 'Transform this into a thought-provoking post that demonstrates expertise and provides value'
  },
  {
    id: '3',
    name: 'Personal Story',
    description: 'Share personal experiences and connect with your audience',
    category: 'personal',
    prompt: 'Turn this into a compelling personal story that resonates and inspires others'
  },
  {
    id: '4',
    name: 'Industry News',
    description: 'Comment on industry trends and news',
    category: 'business',
    prompt: 'Create a professional commentary on this topic with your unique perspective'
  },
  {
    id: '5',
    name: 'Achievement Celebration',
    description: 'Celebrate milestones and team achievements',
    category: 'announcement',
    prompt: 'Create an celebratory post that acknowledges achievements while staying humble'
  },
  {
    id: '6',
    name: 'Educational Content',
    description: 'Share knowledge and teach your audience',
    category: 'marketing',
    prompt: 'Transform this into educational content that provides clear value and actionable insights'
  }
]