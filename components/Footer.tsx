import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* 회사 정보 */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-youtube-red rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">유</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-senior-lg">유튜브 시작하기</h3>
                <p className="text-sm">40대+ 중장년을 위한 유튜브 코칭</p>
              </div>
            </div>

            <p className="text-senior text-gray-400 mb-6 max-w-md">
              나이는 숫자에 불과합니다. 당신의 경험과 지혜를 세상과 나누어
              새로운 꿈을 현실로 만들어보세요. 전문 코치가 함께합니다.
            </p>

            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-lg">
                <span className="sr-only">YouTube</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-lg">
                <span className="sr-only">카카오톡</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-lg">
                <span className="sr-only">네이버 블로그</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M1.6 0h20.8C23.37 0 24 .63 24 1.41v21.18c0 .78-.63 1.41-1.41 1.41H1.6C.72 24 0 23.28 0 22.4V1.6C0 .72.72 0 1.6 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-senior">서비스</h4>
            <ul className="space-y-3">
              <li><Link href="#coaching" className="text-senior hover:text-white transition-colors">코칭 프로그램</Link></li>
              <li><Link href="#success" className="text-senior hover:text-white transition-colors">성공 사례</Link></li>
              <li><Link href="#guide" className="text-senior hover:text-white transition-colors">유튜브 가이드</Link></li>
              <li><Link href="#contact" className="text-senior hover:text-white transition-colors">무료 상담</Link></li>
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-senior">연락처</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <span className="text-blue-400">📞</span>
                <span className="text-senior">1588-0000</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-blue-400">📧</span>
                <span className="text-senior">help@youtube-senior.co.kr</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-400">📍</span>
                <span className="text-senior">서울특별시 강남구<br />테헤란로 123길 45</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-blue-400">🕒</span>
                <span className="text-senior">평일 9:00-18:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 정보 */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              <p>&copy; 2024 유튜브 시작하기. All rights reserved.</p>
            </div>

            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                개인정보처리방침
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                이용약관
              </Link>
              <Link href="/business" className="text-gray-400 hover:text-white transition-colors">
                사업자정보
              </Link>
            </div>
          </div>

          {/* 추가 인증 및 정보 */}
          <div className="mt-6 pt-6 border-t border-gray-800 text-center">
            <p className="text-xs text-gray-500">
              사업자등록번호: 123-45-67890 | 대표: 홍길동 | 통신판매업신고: 2024-서울강남-1234<br />
              본 사이트는 40세 이상 중장년층의 유튜브 성공을 위한 전문 코칭 서비스를 제공합니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}