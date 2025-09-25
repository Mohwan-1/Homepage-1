# 구글 시트 챗봇 데이터 연동 설정 가이드

## 개요
유튜브 코칭 홈페이지의 AI 챗봇 대화 데이터를 구글 시트에 자동으로 저장하는 기능을 설정하는 방법입니다.

## 설정 단계

### 1. 구글 시트 준비
- 구글 시트 ID: `1oDIHHSSv0hSOc4dr_jjMCK_KzpWZDTG2fhbmjapxkXQ`
- 해당 구글 시트에 접근 권한이 있는지 확인하세요.

### 2. Google Apps Script 설정

#### 2.1 Apps Script 프로젝트 생성
1. [Google Apps Script](https://script.google.com/) 접속
2. "새 프로젝트" 클릭
3. 프로젝트 이름을 "유튜브코칭챗봇연동"으로 설정

#### 2.2 코드 복사
1. `googleappsc.js` 파일의 모든 내용을 복사
2. Apps Script 에디터에 붙여넣기
3. 코드 저장 (Ctrl+S)

#### 2.3 권한 설정
1. "실행" 버튼 클릭하여 권한 요청
2. Google 계정 로그인 및 권한 승인
3. 구글 시트 액세스 권한 허용

#### 2.4 웹 앱 배포
1. 우측 상단 "배포" → "새 배포" 클릭
2. 배포 유형: "웹 앱" 선택
3. 설정:
   - 실행 계정: "나"
   - 액세스 권한: "모든 사용자" 또는 "Google 계정이 있는 모든 사용자"
4. "배포" 클릭
5. **웹 앱 URL 복사** (중요!)

### 3. Next.js 환경 변수 설정

#### 3.1 .env.local 파일 수정
```env
GEMINI_API_KEY=AIzaSyBSEAmSoI6K2Xt2InQ0O44C3XMv2XI1oZo

# Google Sheets 연동을 위한 웹앱 URL
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/{YOUR_SCRIPT_ID}/exec
```

**{YOUR_SCRIPT_ID} 부분을 실제 웹 앱 URL로 교체하세요.**

#### 3.2 서버 재시작
```bash
npm run dev
```

## 데이터 구조

### 구글 시트에 저장되는 데이터
| 컬럼 | 설명 | 예시 |
|------|------|------|
| 시간 | 대화 시각 | 2024-01-15 14:30:25 |
| 사용자ID | 익명 사용자 식별자 | user_123456 |
| 사용자 메시지 | 사용자 질문 | 유튜브 채널을 시작하려면? |
| 봇 응답 | AI 답변 | 안녕하세요! 채널 시작은... |
| 세션ID | 대화 세션 식별자 | session_1705394225_abc123 |
| 연령대 | 추정 연령대 | 40대, 50대, 미분류 |
| 주제 | 자동 분류된 주제 | 채널시작, 편집, 수익화 |
| 만족도 | 사용자 평가 | 1-5 (추후 구현) |

### 자동 분류되는 주제들
- **채널시작**: 채널 개설, 시작 방법
- **채널성장**: 구독자, 조회수 증대
- **편집**: 영상 편집, 편집 프로그램
- **촬영**: 카메라, 조명, 음향 설정
- **콘텐츠**: 주제 기획, 아이디어
- **수익화**: 광고 수익, 스폰서십
- **마케팅**: 홍보, SNS 활용
- **기술**: 업로드, 썸네일, SEO
- **문제해결**: 기술적 문제, 에러

## 분석 기능

### 1. 일별 통계 조회
```javascript
// Apps Script에서 실행
const stats = getDailyStats(new Date('2024-01-15'))
console.log(stats)
```

### 2. 연령대별 통계
```javascript
const ageStats = getAgeGroupStats()
console.log(ageStats)
```

### 3. 자주 묻는 질문
```javascript
const faq = getFrequentQuestions(10)
console.log(faq)
```

### 4. 만족도 분석
```javascript
const satisfaction = getSatisfactionStats()
console.log(satisfaction)
```

## 테스트 방법

### 1. 챗봇 테스트
1. 홈페이지 접속: `http://localhost:3004`
2. 우측 하단 챗봇 아이콘 클릭
3. 테스트 메시지 전송: "유튜브 채널 시작 방법"

### 2. 데이터 확인
1. 구글 시트에서 '챗봇데이터' 탭 확인
2. 새로운 행이 추가되었는지 확인
3. 모든 컬럼에 데이터가 올바르게 입력되었는지 검증

### 3. Apps Script 로그 확인
1. Apps Script 에디터 → "실행" 탭
2. 로그에서 에러나 성공 메시지 확인

## 문제 해결

### 권한 오류
- Apps Script에서 구글 시트 액세스 권한 재승인
- 시트 공유 설정에서 Apps Script 실행 계정에 편집 권한 부여

### 데이터가 저장되지 않는 경우
1. `.env.local`의 `GOOGLE_SHEETS_WEBHOOK_URL` 확인
2. Apps Script 웹 앱 URL이 올바른지 확인
3. 브라우저 개발자 도구 → Network 탭에서 API 호출 확인
4. Next.js 서버 콘솔 로그 확인

### Apps Script 실행 오류
1. `initialize()` 함수를 먼저 실행하여 시트 초기화
2. 구글 시트 ID가 올바른지 확인
3. 시트 접근 권한 확인

## 보안 고려사항

### 개인정보 보호
- 사용자 IP 주소는 해시화되어 저장
- 실제 개인 식별 정보는 수집하지 않음
- 사용자 메시지는 서비스 개선 목적으로만 사용

### 데이터 암호화
- 민감한 정보는 환경 변수로 관리
- HTTPS를 통한 안전한 데이터 전송

## 추가 개발 예정 기능

1. **사용자 만족도 평가**: 챗봇 답변에 대한 별점 평가
2. **실시간 대시보드**: 구글 데이터 스튜디오 연동
3. **자동 보고서**: 주간/월간 챗봇 성과 보고서
4. **키워드 트렌드 분석**: 시기별 인기 질문 분석
5. **사용자 세분화**: 연령대별 맞춤 답변 개선

## 연락처
기술적 문제나 추가 기능 요청은 개발팀으로 문의해주세요.