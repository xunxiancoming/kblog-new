import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  imageUrl: string
  demoUrl: string
  repoUrl: string
}

const projects: Project[] = [
  {
    id: 1,
    title: '电商管理后台',
    description: '基于React和TypeScript开发的现代化电商管理后台系统，包含商品管理、订单处理、数据分析等功能。',
    technologies: ['React', 'TypeScript', 'Ant Design', 'Node.js'],
    imageUrl: '/projects/ecommerce-admin.jpg',
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/yourusername/ecommerce-admin'
  },
  {
    id: 2,
    title: '任务管理应用',
    description: '一个功能完整的任务管理应用，支持团队协作、任务分配、进度跟踪等功能。',
    technologies: ['Next.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    imageUrl: '/projects/task-manager.jpg',
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/yourusername/task-manager'
  },
  {
    id: 3,
    title: '博客平台',
    description: '使用Next.js构建的现代化博客平台，支持Markdown写作、标签分类、评论系统等功能。',
    technologies: ['Next.js', 'TypeScript', 'MDX', 'shadcn/ui'],
    imageUrl: '/projects/blog-platform.jpg',
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/yourusername/blog-platform'
  },
  {
    id: 4,
    title: '天气应用',
    description: '简洁美观的天气预报应用，提供7天天气预报、空气质量指数、生活建议等功能。',
    technologies: ['React Native', 'TypeScript', 'Redux', 'Weather API'],
    imageUrl: '/projects/weather-app.jpg',
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/yourusername/weather-app'
  },
  {
    id: 5,
    title: '数据可视化平台',
    description: '企业级数据可视化平台，支持多种图表类型、实时数据更新、自定义仪表板等功能。',
    technologies: ['Vue.js', 'D3.js', 'ECharts', 'WebSocket'],
    imageUrl: '/projects/data-visualization.jpg',
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/yourusername/data-visualization'
  },
  {
    id: 6,
    title: '在线聊天应用',
    description: '基于WebSocket的实时聊天应用，支持群聊、私聊、文件传输、消息加密等功能。',
    technologies: ['Socket.io', 'Express.js', 'MongoDB', 'JWT'],
    imageUrl: '/projects/chat-app.jpg',
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/yourusername/chat-app'
  }
]

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">我的作品</h1>
        <p className="text-lg text-muted-foreground">
          这里展示了我参与开发的一些项目，涵盖Web应用、移动应用和数据可视化等领域。
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader className="p-0">
              <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                <div className="text-center">
                  <svg
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-muted-foreground mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                  <p className="text-xs sm:text-sm text-muted-foreground">项目截图</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <CardTitle className="text-lg sm:text-xl mb-2 group-hover:text-primary transition-colors line-clamp-2">
                {project.title}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </CardDescription>

              <div className="flex flex-wrap gap-1 sm:gap-2 mb-4">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="inline-block px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="inline-block px-2 py-1 text-xs bg-muted text-muted-foreground rounded">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
            </CardContent>

            <CardFooter className="pt-0">
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <Button variant="outline" size="sm" asChild className="flex-1">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    演示
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild className="flex-1">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    源码
                  </a>
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}