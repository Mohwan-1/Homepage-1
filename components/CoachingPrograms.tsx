export default function CoachingPrograms() {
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
      popular: false,
      bgColor: "bg-white"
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
      popular: true,
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-50"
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
      popular: false,
      bgColor: "bg-white"
    }
  ]

  return (
    <section id="coaching" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            단계별 <span className="text-blue-600">맞춤 코칭</span> 프로그램
          </h2>
          <p className="section-subtitle">
            초보자부터 전문가까지, 당신의 수준에 맞는 체계적인 유튜브 교육을 제공합니다.
            모든 과정은 시니어 친화적으로 설계되어 있습니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`${program.bgColor} rounded-2xl p-8 shadow-lg border-2 ${
                program.popular ? 'border-blue-500 scale-105' : 'border-gray-200'
              } relative transition-transform duration-200 hover:scale-105`}
            >
              {program.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    ⭐ 가장 인기
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.title}</h3>
                <p className="text-senior text-gray-600 mb-4">{program.subtitle}</p>
                <div className="text-3xl font-bold text-blue-600 mb-2">{program.price}</div>
                <div className="text-senior text-gray-500">{program.duration}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {program.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <span className="text-senior text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-lg font-medium text-senior transition-colors duration-200 ${
                program.popular
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-900 hover:bg-gray-800 text-white'
              }`}>
                프로그램 신청하기
              </button>
            </div>
          ))}
        </div>

        {/* 추가 혜택 */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            🎁 모든 과정 공통 혜택
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 text-xl">📚</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-senior">평생 학습 지원</h4>
                <p className="text-gray-600">과정 수료 후에도 업데이트 자료 무료 제공</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 text-xl">👥</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-senior">커뮤니티 참여</h4>
                <p className="text-gray-600">동기들과 함께하는 전용 온라인 커뮤니티</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-600 text-xl">🎯</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-senior">개인별 맞춤 피드백</h4>
                <p className="text-gray-600">당신의 채널에 최적화된 구체적인 조언</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-purple-600 text-xl">🔄</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-senior">100% 환불 보장</h4>
                <p className="text-gray-600">첫 2주 내 만족하지 않으면 전액 환불</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}