import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import NewsSection from '../components/NewsSection'
import Chatbot from '../components/Chatbot'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import {
  Smartphone,
  Video,
  Upload,
  Star,
  Check,
  Users,
  TrendingUp,
  Clock,
  BookOpen,
  Headphones,
  Award,
  RefreshCw,
  Youtube,
  MessageCircle,
  MapPin,
  Phone,
  Mail
} from 'lucide-react'

export default function Home() {
  const programs = [
    {
      title: "기초반",
      subtitle: "유튜브 첫 걸음",
      price: "299,000원",
      duration: "4주 과정",
      features: [
        "📱 스마트폰으로 영상 촬영하기",
        "✂️ 간단한 영상 편집 배우기",
        "📝 채널 개설 및 설정",
        "🎯 콘텐츠 기획 방법",
        "💬 1:1 개인 코칭 2회"
      ],
      popular: false
    },
    {
      title: "실전반",
      subtitle: "본격 유튜버 되기",
      price: "599,000원",
      duration: "8주 과정",
      features: [
        "🎬 전문 촬영 기법 익히기",
        "💻 고급 편집 프로그램 활용",
        "📈 채널 성장 전략",
        "💰 수익화 설정 및 관리",
        "👥 커뮤니티 관리 방법",
        "💬 1:1 개인 코칭 4회",
        "📊 월 1회 성과 분석"
      ],
      popular: true
    },
    {
      title: "마스터반",
      subtitle: "유튜브 전문가 과정",
      price: "999,000원",
      duration: "12주 과정",
      features: [
        "🏆 프로급 콘텐츠 제작",
        "📊 데이터 분석 및 최적화",
        "🤝 브랜드 콜라보 및 협업",
        "📱 멀티플랫폼 활용 전략",
        "👨‍🏫 멘토링 및 네트워킹",
        "💬 1:1 개인 코칭 6회",
        "🎯 맞춤형 성장 전략 수립"
      ],
      popular: false
    }
  ]

  const successStories = [
    {
      name: "김영수",
      age: 52,
      channel: "아빠의 목공방",
      subscribers: "8.5만",
      category: "DIY/취미",
      story: "평생 목수로 일했던 경험을 유튜브로 공유하기 시작했습니다. 처음엔 영상 찍는 것도 어려웠지만, 지금은 많은 분들이 제 영상을 보고 목공을 배우고 계십니다.",
      achievement: "월 수익 200만원 달성",
      icon: "👨‍🔧"
    },
    {
      name: "박영희",
      age: 58,
      channel: "엄마손 레시피",
      subscribers: "12.3만",
      category: "요리/생활",
      story: "40년 요리 경험을 젊은 세대와 나누고 싶어 시작했습니다. 전통 요리부터 간편 레시피까지, 이제는 요리책까지 출간하게 되었어요!",
      achievement: "요리책 출간 및 기업 협찬",
      icon: "👩‍🍳"
    },
    {
      name: "이정호",
      age: 45,
      channel: "중년 헬스 일기",
      subscribers: "6.7만",
      category: "건강/운동",
      story: "40대 중반 건강을 되찾기 위해 시작한 운동을 기록하며 시작한 채널입니다. 같은 고민을 가진 중년층에게 희망을 주고 있다는 댓글을 볼 때 보람을 느껴요.",
      achievement: "피트니스 브랜드 앰배서더",
      icon: "💪"
    }
  ]

  return (
    <>
      <Head>
        <title>유튜브 시작하기 - 40대+ 중장년을 위한 유튜브 코칭</title>
        <meta
          name="description"
          content="40대 이상 중장년층을 위한 전문 유튜브 코칭 서비스. 나이는 숫자에 불과합니다. 당신의 경험과 지혜를 유튜브로 세상과 나누어보세요."
        />
        <meta name="keywords" content="유튜브, 코칭, 중장년, 시니어, 40대, 50대, 60대, 유튜버, 온라인 교육" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />

          {/* 코칭 프로그램 섹션 */}
          <section id="coaching" className="py-16 md:py-24 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <Badge variant="outline" className="text-base px-4 py-2 mb-4">
                  🎯 맞춤 교육 프로그램
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  단계별 <span className="text-primary">맞춤 코칭</span> 프로그램
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  초보자부터 전문가까지, 당신의 수준에 맞는 체계적인 유튜브 교육을 제공합니다.
                  모든 과정은 시니어 친화적으로 설계되어 있습니다.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
                {programs.map((program, index) => (
                  <Card key={index} className={`relative ${program.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                    {program.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary">
                          <Star className="w-4 h-4 mr-1" />
                          가장 인기
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="text-center pb-4">
                      <CardTitle className="text-2xl">{program.title}</CardTitle>
                      <CardDescription className="text-lg">{program.subtitle}</CardDescription>
                      <div className="text-3xl font-bold text-primary mt-4">{program.price}</div>
                      <div className="text-muted-foreground">{program.duration}</div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      <ul className="space-y-3">
                        {program.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-lg">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button className="w-full" size="lg" variant={program.popular ? "default" : "outline"}>
                        프로그램 신청하기
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* 추가 혜택 */}
              <Card className="max-w-4xl mx-auto">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl flex items-center justify-center">
                    🎁 모든 과정 공통 혜택
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { icon: BookOpen, title: "평생 학습 지원", desc: "과정 수료 후에도 업데이트 자료 무료 제공" },
                      { icon: Users, title: "커뮤니티 참여", desc: "동기들과 함께하는 전용 온라인 커뮤니티" },
                      { icon: Award, title: "개인별 맞춤 피드백", desc: "당신의 채널에 최적화된 구체적인 조언" },
                      { icon: RefreshCw, title: "100% 환불 보장", desc: "첫 2주 내 만족하지 않으면 전액 환불" }
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <benefit.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-1">{benefit.title}</h4>
                          <p className="text-muted-foreground">{benefit.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 성공 사례 섹션 */}
          <section id="success" className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <Badge variant="outline" className="text-base px-4 py-2 mb-4">
                  🏆 실제 성공 스토리
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  <span className="text-primary">성공한 시니어</span> 유튜버들
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  나이는 단순한 숫자입니다. 우리 수강생들이 어떻게 꿈을 현실로 만들었는지 확인해보세요.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
                {successStories.map((story, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                        {story.icon}
                      </div>
                      <CardTitle className="text-xl">{story.name}님</CardTitle>
                      <CardDescription>만 {story.age}세 · {story.category}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold flex items-center">
                              <Youtube className="w-4 h-4 mr-1 text-red-600" />
                              {story.channel}
                            </span>
                            <Badge variant="secondary">구독자 {story.subscribers}</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            🏆 {story.achievement}
                          </div>
                        </CardContent>
                      </Card>

                      <blockquote className="text-muted-foreground italic leading-relaxed">
                        "{story.story}"
                      </blockquote>

                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="bg-muted/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-primary">{story.subscribers}</div>
                          <div className="text-sm text-muted-foreground">구독자</div>
                        </div>
                        <div className="bg-muted/50 rounded-lg p-3">
                          <div className="text-lg font-bold text-green-600">성공</div>
                          <div className="text-sm text-muted-foreground">수익화</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* 전체 통계 */}
              <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl md:text-3xl font-bold mb-8">
                    함께한 시니어들의 놀라운 성과
                  </h3>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                      { value: "200+", label: "성공한 수강생", icon: Users },
                      { value: "500만+", label: "총 구독자 수", icon: TrendingUp },
                      { value: "85%", label: "수익화 달성률", icon: Award },
                      { value: "95%", label: "만족도", icon: Star }
                    ].map((stat, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-center">
                          <stat.icon className="w-8 h-8 mr-2" />
                          <div className="text-3xl md:text-4xl font-bold">{stat.value}</div>
                        </div>
                        <div className="text-lg opacity-90">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="text-center mt-12">
                <p className="text-xl text-muted-foreground mb-6">
                  당신도 다음 성공 스토리의 주인공이 될 수 있습니다
                </p>
                <Button size="lg" className="text-lg px-8 py-4">
                  🚀 지금 시작하기
                </Button>
              </div>
            </div>
          </section>

          {/* 간단한 가이드 섹션 */}
          <section id="guide" className="py-16 md:py-24 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <Badge variant="outline" className="text-base px-4 py-2 mb-4">
                  📖 시작 가이드
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  유튜브 시작 <span className="text-primary">3단계 가이드</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  복잡하게 생각하지 마세요. 이 3단계만 따라하면 누구나 유튜브를 시작할 수 있습니다.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {[
                  {
                    step: 1,
                    title: "준비하기",
                    icon: Smartphone,
                    desc: "스마트폰과 기본 아이디어만 있으면 OK!\n복잡한 장비는 나중에 천천히 준비해도 됩니다."
                  },
                  {
                    step: 2,
                    title: "촬영하기",
                    icon: Video,
                    desc: "완벽하지 않아도 괜찮아요!\n진정성 있는 당신만의 이야기를 담아보세요."
                  },
                  {
                    step: 3,
                    title: "업로드하기",
                    icon: Upload,
                    desc: "제목과 설명을 간단히 작성하고 업로드!\n첫 영상이 가장 중요한 시작점입니다."
                  }
                ].map((guide, index) => (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-8">
                      <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                        {guide.step}
                      </div>
                      <h3 className="text-xl font-bold mb-4 flex items-center justify-center">
                        <guide.icon className="w-6 h-6 mr-2" />
                        {guide.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {guide.desc}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* 최신 뉴스 섹션 */}
          <NewsSection />

          {/* 상담 신청 섹션 */}
          <section id="contact" className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary/80">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="text-primary-foreground">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  🎯 무료 상담으로 시작해보세요
                </h2>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                  아직 망설이고 계신가요? 전문 코치와 1:1 무료 상담을 통해
                  당신만의 유튜브 성공 전략을 미리 확인해보세요.
                </p>
              </div>

              <Card className="max-w-md mx-auto">
                <CardHeader>
                  <CardTitle className="text-2xl">무료 상담 신청</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <Input placeholder="이름" className="text-lg p-4" />
                    <Input type="tel" placeholder="연락처" className="text-lg p-4" />
                    <select className="w-full p-4 border border-input rounded-md text-lg">
                      <option value="">관심 분야를 선택해주세요</option>
                      <option value="cooking">요리/레시피</option>
                      <option value="hobby">취미/DIY</option>
                      <option value="health">건강/운동</option>
                      <option value="education">교육/강의</option>
                      <option value="lifestyle">라이프스타일</option>
                      <option value="business">비즈니스</option>
                      <option value="other">기타</option>
                    </select>
                    <Textarea
                      rows={3}
                      placeholder="간단한 상담 내용이나 궁금한 점을 적어주세요 (선택사항)"
                      className="text-lg"
                    />

                    <Button type="submit" className="w-full text-lg py-4" size="lg">
                      <Phone className="w-5 h-5 mr-2" />
                      무료 상담 신청하기
                    </Button>
                  </form>

                  <p className="text-sm text-muted-foreground mt-4">
                    * 상담은 평일 9시-18시에 진행됩니다<br />
                    * 개인정보는 상담 목적으로만 사용됩니다
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-background border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* 회사 정보 */}
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                    <Youtube className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">유튜브 시작하기</h3>
                    <p className="text-sm text-muted-foreground">40대+ 중장년을 위한 유튜브 코칭</p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                  나이는 숫자에 불과합니다. 당신의 경험과 지혜를 세상과 나누어
                  새로운 꿈을 현실로 만들어보세요. 전문 코치가 함께합니다.
                </p>
              </div>

              {/* 빠른 링크 */}
              <div>
                <h4 className="font-semibold mb-4 text-lg">서비스</h4>
                <ul className="space-y-3">
                  <li><Link href="#coaching" className="text-muted-foreground hover:text-foreground transition-colors">코칭 프로그램</Link></li>
                  <li><Link href="#success" className="text-muted-foreground hover:text-foreground transition-colors">성공 사례</Link></li>
                  <li><Link href="#guide" className="text-muted-foreground hover:text-foreground transition-colors">유튜브 가이드</Link></li>
                  <li><Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">무료 상담</Link></li>
                </ul>
              </div>

              {/* 연락처 */}
              <div>
                <h4 className="font-semibold mb-4 text-lg">연락처</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <span>1588-0000</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <span>help@youtube-senior.co.kr</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <span>서울특별시 강남구<br />테헤란로 123길 45</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>평일 9:00-18:00</span>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-12" />

            {/* 하단 정보 */}
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-muted-foreground">
                <p>&copy; 2024 유튜브 시작하기. All rights reserved.</p>
              </div>

              <div className="flex space-x-6 text-sm">
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  개인정보처리방침
                </Link>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  이용약관
                </Link>
                <Link href="/business" className="text-muted-foreground hover:text-foreground transition-colors">
                  사업자정보
                </Link>
              </div>
            </div>

            {/* 추가 인증 및 정보 */}
            <div className="mt-6 pt-6 border-t text-center">
              <p className="text-xs text-muted-foreground">
                사업자등록번호: 123-45-67890 | 대표: 홍길동 | 통신판매업신고: 2024-서울강남-1234<br />
                본 사이트는 40세 이상 중장년층의 유튜브 성공을 위한 전문 코칭 서비스를 제공합니다.
              </p>
            </div>
          </div>
        </footer>

        {/* AI 챗봇 */}
        <Chatbot />
      </div>
    </>
  )
}