import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Play, Target, TrendingUp, Users, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 텍스트 콘텐츠 */}
          <div className="text-center lg:text-left">
            <div className="mb-4">
              <Badge variant="secondary" className="text-base px-4 py-2">
                ✨ 40대+ 전용 프로그램
              </Badge>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-red-600">40대+</span> 중장년도<br />
              <span className="text-primary">유튜브 스타</span>가<br />
              될 수 있습니다
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              나이는 숫자에 불과합니다. 당신의 경험과 지혜를 유튜브로 세상과 나누어보세요.
              전문 코치가 처음부터 끝까지 함께합니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button asChild size="lg" className="text-lg px-8 py-4">
                <Link href="#coaching">
                  <Target className="w-5 h-5 mr-2" />
                  코칭 프로그램 보기
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
                <Link href="#success">
                  <Play className="w-5 h-5 mr-2" />
                  성공 사례 보기
                </Link>
              </Button>
            </div>

            {/* 신뢰도 지표 */}
            <div className="grid grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <div className="flex items-center justify-center text-3xl font-bold text-primary">
                  <Users className="w-8 h-8 mr-2" />
                  200+
                </div>
                <div className="text-lg text-muted-foreground">성공한 시니어</div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center text-3xl font-bold text-primary">
                  <TrendingUp className="w-8 h-8 mr-2" />
                  95%
                </div>
                <div className="text-lg text-muted-foreground">만족도</div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center text-3xl font-bold text-primary">
                  <Clock className="w-8 h-8 mr-2" />
                  3개월
                </div>
                <div className="text-lg text-muted-foreground">평균 성공 기간</div>
              </div>
            </div>
          </div>

          {/* 이미지/비디오 영역 */}
          <div className="relative">
            <Card className="mx-auto max-w-md shadow-2xl">
              <CardContent className="p-8">
                <div className="aspect-video bg-gradient-to-br from-red-100 to-red-50 dark:from-red-950 dark:to-red-900 rounded-lg mb-6 flex items-center justify-center relative overflow-hidden">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>

                  {/* 배경 장식 */}
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-red-600">
                      LIVE
                    </Badge>
                  </div>
                </div>

                <div className="text-center space-y-4">
                  <h3 className="text-xl font-semibold">
                    "60세에 시작해서 구독자 10만명!"
                  </h3>
                  <p className="text-muted-foreground">
                    - 박영희님 (요리 채널)
                  </p>

                  {/* 재생 통계 */}
                  <div className="flex justify-between text-sm text-muted-foreground pt-4 border-t">
                    <div className="flex items-center space-x-1">
                      <span>👀</span>
                      <span>5.2M</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>👍</span>
                      <span>15K</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>💬</span>
                      <span>892</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 배경 장식 */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-200/30 dark:bg-blue-800/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            <div className="absolute -bottom-8 -left-4 w-72 h-72 bg-purple-200/30 dark:bg-purple-800/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}