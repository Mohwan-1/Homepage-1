import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Newspaper,
  ExternalLink,
  RefreshCw,
  Clock,
  TrendingUp
} from 'lucide-react'

interface NewsArticle {
  id: string
  title: string
  url: string
  imageUrl?: string
  category: string
  timestamp: string
  crawledAt: string
}

interface NewsData {
  lastUpdated: string
  count: number
  articles: NewsArticle[]
}

export default function NewsSection() {
  const [newsData, setNewsData] = useState<NewsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 뉴스 데이터 가져오기
  const fetchNews = async (forceRefresh = false) => {
    try {
      if (forceRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      const method = forceRefresh ? 'POST' : 'GET'
      const response = await fetch('/api/news', { method })
      const result = await response.json()

      if (result.success) {
        setNewsData(result.data)
        setError(null)
      } else {
        setError(result.error || '뉴스를 가져오는 중 오류가 발생했습니다.')
      }

    } catch (err) {
      console.error('뉴스 가져오기 실패:', err)
      setError('네트워크 오류가 발생했습니다.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  // 컴포넌트 마운트 시 뉴스 가져오기
  useEffect(() => {
    fetchNews()
  }, [])

  // 시간 포맷팅
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // 카테고리 색상 매핑
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      '헤드라인': 'bg-red-100 text-red-800',
      '정치': 'bg-blue-100 text-blue-800',
      '경제': 'bg-green-100 text-green-800',
      '사회': 'bg-purple-100 text-purple-800',
      '국제': 'bg-orange-100 text-orange-800',
      '일반': 'bg-gray-100 text-gray-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  // 로딩 상태
  if (loading) {
    return (
      <div className="news-section py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-primary/10 rounded-full">
              <RefreshCw className="w-6 h-6 animate-spin text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">최신 뉴스 불러오는 중...</h2>
            <p className="text-gray-600">잠시만 기다려주세요.</p>
          </div>
        </div>
      </div>
    )
  }

  // 에러 상태
  if (error) {
    return (
      <div className="news-section py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto">
            <CardContent className="pt-6">
              <div className="text-center">
                <Newspaper className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="font-semibold text-gray-900 mb-2">뉴스를 불러올 수 없습니다</h3>
                <p className="text-sm text-gray-600 mb-4">{error}</p>
                <Button onClick={() => fetchNews()} size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  다시 시도
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <section className="news-section py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-primary/10 rounded-full">
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            📈 유튜브 & 콘텐츠 최신 뉴스
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            콘텐츠 창작과 유튜브 관련 최신 소식을 실시간으로 확인하세요
          </p>

          {/* 업데이트 정보 및 새로고침 버튼 */}
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>마지막 업데이트: {newsData ? formatTime(newsData.lastUpdated) : '-'}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fetchNews(true)}
              disabled={refreshing}
            >
              {refreshing ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              새로고침
            </Button>
          </div>
        </div>

        {/* 뉴스 그리드 */}
        {newsData && newsData.articles && newsData.articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsData.articles.map((article, index) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                {/* 뉴스 이미지 또는 기본 배경 */}
                <div className="relative w-full h-48 overflow-hidden">
                  {article.imageUrl ? (
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        // 이미지 로딩 실패시 기본 배경으로 교체
                        const target = e.target as HTMLImageElement;
                        const parent = target.parentElement as HTMLDivElement;
                        if (parent) {
                          target.style.display = 'none';
                          parent.className = parent.className + ' bg-gradient-to-br from-primary/10 to-primary/5';
                          parent.innerHTML = `
                            <div class="flex items-center justify-center h-full">
                              <svg class="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                              </svg>
                            </div>
                            <div class="absolute top-3 left-3">
                              <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(article.category)}">${article.category}</span>
                            </div>
                          `;
                        }
                      }}
                    />
                  ) : (
                    // 이미지가 없을 때 기본 배경
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                      <Newspaper className="w-16 h-16 text-gray-300" />
                    </div>
                  )}

                  {/* 카테고리 배지 */}
                  <div className="absolute top-3 left-3">
                    <Badge
                      variant="secondary"
                      className={`text-xs backdrop-blur-sm bg-white/90 ${getCategoryColor(article.category).replace('bg-', 'text-').replace('-100', '-700')}`}
                    >
                      {article.category}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  {/* 시간 표시 */}
                  <div className="flex justify-end mb-2">
                    <span className="text-xs text-gray-500">
                      {formatTime(article.timestamp)}
                    </span>
                  </div>

                  <CardTitle className="text-base leading-snug line-clamp-3 min-h-[60px]">
                    {article.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="pt-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => window.open(article.url, '_blank', 'noopener,noreferrer')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    기사 읽기
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Newspaper className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              아직 뉴스가 없습니다
            </h3>
            <p className="text-gray-500 mb-4">
              첫 번째 뉴스 업데이트를 진행해주세요
            </p>
            <Button onClick={() => fetchNews(true)} disabled={refreshing}>
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              뉴스 가져오기
            </Button>
          </div>
        )}

        {/* 안내 메시지 */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            💡 뉴스는 1시간마다 자동으로 업데이트됩니다.
            유튜브 콘텐츠 창작에 도움이 되는 최신 정보를 놓치지 마세요!
          </p>
        </div>
      </div>
    </section>
  )
}