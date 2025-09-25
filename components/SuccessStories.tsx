export default function SuccessStories() {
  const stories = [
    {
      name: "김영수",
      age: 52,
      channel: "아빠의 목공방",
      subscribers: "8.5만",
      category: "DIY/취미",
      story: "평생 목수로 일했던 경험을 유튜브로 공유하기 시작했습니다. 처음엔 영상 찍는 것도 어려웠지만, 지금은 많은 분들이 제 영상을 보고 목공을 배우고 계십니다.",
      achievement: "월 수익 200만원 달성",
      image: "👨‍🔧",
      bgColor: "bg-blue-50"
    },
    {
      name: "박영희",
      age: 58,
      channel: "엄마손 레시피",
      subscribers: "12.3만",
      category: "요리/생활",
      story: "40년 요리 경험을 젊은 세대와 나누고 싶어 시작했습니다. 전통 요리부터 간편 레시피까지, 이제는 요리책까지 출간하게 되었어요!",
      achievement: "요리책 출간 및 기업 협찬",
      image: "👩‍🍳",
      bgColor: "bg-green-50"
    },
    {
      name: "이정호",
      age: 45,
      channel: "중년 헬스 일기",
      subscribers: "6.7만",
      category: "건강/운동",
      story: "40대 중반 건강을 되찾기 위해 시작한 운동을 기록하며 시작한 채널입니다. 같은 고민을 가진 중년층에게 희망을 주고 있다는 댓글을 볼 때 보람을 느껴요.",
      achievement: "피트니스 브랜드 앰배서더",
      image: "💪",
      bgColor: "bg-orange-50"
    }
  ]

  return (
    <section id="success" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            <span className="text-blue-600">성공한 시니어</span> 유튜버들
          </h2>
          <p className="section-subtitle">
            나이는 단순한 숫자입니다. 우리 수강생들이 어떻게 꿈을 현실로 만들었는지 확인해보세요.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {stories.map((story, index) => (
            <div
              key={index}
              className={`${story.bgColor} rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300`}
            >
              {/* 프로필 섹션 */}
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-md">
                  {story.image}
                </div>
                <h3 className="text-senior-xl font-bold text-gray-900">{story.name}님</h3>
                <p className="text-gray-600">만 {story.age}세 · {story.category}</p>
              </div>

              {/* 채널 정보 */}
              <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900 text-senior">📺 {story.channel}</span>
                  <span className="text-youtube-red font-bold">구독자 {story.subscribers}</span>
                </div>
                <div className="text-sm text-gray-600">
                  🏆 {story.achievement}
                </div>
              </div>

              {/* 스토리 */}
              <blockquote className="text-gray-700 text-senior italic leading-relaxed mb-6">
                "{story.story}"
              </blockquote>

              {/* 통계 */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white rounded-lg p-3 border border-gray-200">
                  <div className="text-lg font-bold text-blue-600">{story.subscribers}</div>
                  <div className="text-sm text-gray-600">구독자</div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-gray-200">
                  <div className="text-lg font-bold text-green-600">성공</div>
                  <div className="text-sm text-gray-600">수익화</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 전체 통계 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-8">
            함께한 시니어들의 놀라운 성과
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">200+</div>
              <div className="text-senior">성공한 수강생</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">500만+</div>
              <div className="text-senior">총 구독자 수</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">85%</div>
              <div className="text-senior">수익화 달성률</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">95%</div>
              <div className="text-senior">만족도</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-senior-lg text-gray-600 mb-6">
            당신도 다음 성공 스토리의 주인공이 될 수 있습니다
          </p>
          <button className="btn-primary text-senior-lg px-8 py-4">
            🚀 지금 시작하기
          </button>
        </div>
      </div>
    </section>
  )
}