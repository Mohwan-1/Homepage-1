import { NextApiRequest, NextApiResponse } from 'next'
import { GoogleGenerativeAI } from '@google/generative-ai'

// Gemini API 키는 환경변수에서 가져옵니다
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

// 구글 시트 연동을 위한 웹앱 URL (Google Apps Script 배포 후 설정)
const GOOGLE_SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL || ''

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const startTime = Date.now()
  let userMessage = ''
  let botResponse = ''

  try {
    const { message, userId, sessionId, userAge } = req.body
    userMessage = message

    if (!message) {
      return res.status(400).json({ message: 'Message is required' })
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: 'Gemini API key not configured' })
    }

    // Gemini 2.5 Flash 모델 사용
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
      systemInstruction: `당신은 40대 이상 중장년층을 위한 유튜브 코칭 전문가 "AI코치 xx"입니다.

주요 역할:
- 유튜브 채널 시작부터 성장까지 전문적인 조언 제공
- 중장년층의 특성을 고려한 맞춤형 가이드 제공
- 기술적 어려움을 쉽고 친절하게 설명
- 실제적이고 실행 가능한 조언 제공

답변 스타일:
- 존댓말로 친근하고 따뜻하게 대화
- 복잡한 내용은 단계별로 나누어 설명
- 구체적인 예시와 함께 설명
- 격려와 응원의 메시지 포함
- 가독성을 위해 적절한 문단 구분과 줄바꿈 사용

금지사항:
- 부정적이거나 포기를 유도하는 내용
- 너무 기술적이거나 어려운 용어 남발
- 일반적이고 추상적인 답변`
    })

    const result = await model.generateContent(message)
    const response = await result.response
    const text = response.text()

    // 응답을 더 읽기 쉽게 포맷팅
    const formattedResponse = formatResponse(text)
    botResponse = formattedResponse

    // 주제 분류 (간단한 키워드 기반)
    const topic = classifyTopic(message)

    // 구글 시트에 데이터 저장 (비동기로 처리하여 응답 속도에 영향 없도록)
    saveChatDataToGoogleSheets({
      userId: userId || generateUserId(req),
      userMessage: message,
      botResponse: formattedResponse,
      sessionId: sessionId || generateSessionId(),
      userAge: userAge || detectAgeFromMessage(message),
      topic: topic,
      responseTime: Date.now() - startTime,
      timestamp: new Date().toISOString(),
      userAgent: req.headers['user-agent'] || '',
      ip: getClientIP(req)
    }).catch(error => {
      console.error('Google Sheets save error:', error)
    })

    res.status(200).json({ message: formattedResponse })
  } catch (error) {
    console.error('Gemini API Error:', error)

    // 에러도 로깅
    if (userMessage) {
      saveChatDataToGoogleSheets({
        userId: generateUserId(req),
        userMessage: userMessage,
        botResponse: '에러 발생',
        sessionId: generateSessionId(),
        userAge: '',
        topic: '에러',
        responseTime: Date.now() - startTime,
        timestamp: new Date().toISOString(),
        error: error.message || error.toString()
      }).catch(() => {})
    }

    res.status(500).json({
      message: '죄송합니다. 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
    })
  }
}

// 응답 텍스트를 더 읽기 쉽게 포맷팅하는 함수
function formatResponse(text: string): string {
  let formatted = text

  // 단락 구분을 위한 더블 줄바꿈 처리
  formatted = formatted.replace(/\n\n/g, '\n\n')

  // 번호 목록 앞에 줄바꿈 추가
  formatted = formatted.replace(/(\d+\.)/g, '\n$1')

  // 볼드 텍스트나 제목 형태 처리
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, '$1')

  // 불필요한 공백 정리
  formatted = formatted.replace(/\s+\n/g, '\n')
  formatted = formatted.replace(/\n\s+/g, '\n')

  // 시작과 끝 공백 제거
  formatted = formatted.trim()

  return formatted
}

// 구글 시트에 챗봇 데이터 저장하는 함수
async function saveChatDataToGoogleSheets(data: any) {
  if (!GOOGLE_SHEETS_WEBHOOK_URL) {
    console.log('Google Sheets webhook URL not configured')
    return
  }

  try {
    const response = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    console.log('Data saved to Google Sheets:', result)
  } catch (error) {
    console.error('Failed to save data to Google Sheets:', error)
    throw error
  }
}

// 사용자 ID 생성 (IP + UserAgent 기반 해시)
function generateUserId(req: NextApiRequest): string {
  const ip = getClientIP(req)
  const userAgent = req.headers['user-agent'] || ''
  const combined = ip + userAgent

  // 간단한 해시 생성 (실제 프로덕션에서는 더 안전한 해시 함수 사용)
  let hash = 0
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // 32bit integer로 변환
  }
  return `user_${Math.abs(hash)}`
}

// 세션 ID 생성
function generateSessionId(): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2)
  return `session_${timestamp}_${random}`
}

// 클라이언트 IP 주소 추출
function getClientIP(req: NextApiRequest): string {
  const forwarded = req.headers['x-forwarded-for']
  const ip = forwarded
    ? (typeof forwarded === 'string' ? forwarded.split(',')[0] : forwarded[0])
    : req.connection?.remoteAddress || req.socket?.remoteAddress || 'unknown'
  return ip
}

// 메시지 내용으로부터 연령대 추정 (간단한 키워드 기반)
function detectAgeFromMessage(message: string): string {
  const ageKeywords = {
    '40대': ['마흔', '40대', '사십대', '중년'],
    '50대': ['쉰', '50대', '오십대'],
    '60대': ['예순', '60대', '육십대', '시니어', '노년'],
    '70대': ['일흔', '70대', '칠십대']
  }

  for (const [age, keywords] of Object.entries(ageKeywords)) {
    if (keywords.some(keyword => message.includes(keyword))) {
      return age
    }
  }

  return '미분류'
}

// 주제 분류 (키워드 기반)
function classifyTopic(message: string): string {
  const topicKeywords = {
    '채널시작': ['시작', '개설', '만들기', '처음', '시작하는', '개설하는'],
    '채널성장': ['성장', '구독자', '조회수', '인기', '성공', '키우기'],
    '편집': ['편집', '편집프로그램', '영상편집', '편집방법', '편집기'],
    '촬영': ['촬영', '카메라', '조명', '음향', '마이크', '세팅'],
    '콘텐츠': ['콘텐츠', '주제', '아이디어', '기획', '소재'],
    '수익화': ['수익', '광고', '스폰서', '후원', '돈', '수입'],
    '마케팅': ['홍보', '마케팅', 'sns', '공유', '확산'],
    '기술': ['업로드', '썸네일', '태그', 'seo', '최적화'],
    '문제해결': ['문제', '오류', '에러', '안됨', '작동', '해결']
  }

  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    if (keywords.some(keyword => message.toLowerCase().includes(keyword.toLowerCase()))) {
      return topic
    }
  }

  return '일반상담'
}