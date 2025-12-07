import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">关于我</h1>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col items-center text-center space-y-4">
            <Avatar className="w-32 h-32">
              <AvatarImage src="/avatar.jpg" alt="我的头像" />
              <AvatarFallback className="text-2xl">K</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl mb-2">张三</CardTitle>
              <p className="text-muted-foreground">全栈开发工程师</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-lg leading-relaxed mb-6">
            热爱编程，专注于Web开发领域。拥有5年的开发经验，
            熟练掌握React、Next.js、Node.js等技术栈。
            喜欢探索新技术，乐于分享技术心得。
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" asChild>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-1.425-3.795-1.425-.51-1.29-1.23-1.635-1.23-1.635-1.005-.69.075-.675.075-.675 1.11.075 1.695 1.14 1.695 1.14.99 1.68 2.585 1.185 3.225.9.105-.72.375-1.185.69-1.47-2.505-.27-5.145-1.23-5.145-5.52 0-1.23.435-2.235 1.155-3.015-.12-.285-.51-1.425.12-2.97 0 0 1.005-.315 3.3 1.155.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.47 3.3-1.155 3.3-1.155.63 1.545.24 2.685.12 2.97.72.78 1.155 1.785 1.155 3.015 0 4.305-2.64 5.25-5.145 5.52.405.345.75 1.005.75 2.04 0 1.47-.015 2.655-.015 3.015 0 .315.225.675.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </Button>

            <Button variant="outline" asChild>
              <a href="mailto:your.email@example.com" className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                邮箱联系
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              教育背景
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold">计算机科学与技术 本科</h4>
                <p className="text-sm text-muted-foreground">某某大学 | 2018-2022</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              工作经历
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold">高级前端工程师</h4>
                <p className="text-sm text-muted-foreground">某某科技公司 | 2022-至今</p>
              </div>
              <div>
                <h4 className="font-semibold">前端开发工程师</h4>
                <p className="text-sm text-muted-foreground">某某创业公司 | 2020-2022</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}