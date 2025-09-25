/**
 * 유튜브 코칭 챗봇 데이터 연동을 위한 Google Apps Script
 * Google Sheets ID: 1oDIHHSSv0hSOc4dr_jjMCK_KzpWZDTG2fhbmjapxkXQ
 */

// 구글 시트 ID 설정
const SHEET_ID = '1oDIHHSSv0hSOc4dr_jjMCK_KzpWZDTG2fhbmjapxkXQ';
const SHEET_NAME = '챗봇데이터'; // 시트 탭 이름

/**
 * 챗봇 대화 데이터를 구글 시트에 저장
 * @param {Object} data - 챗봇 대화 데이터
 */
function saveChatbotData(data) {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);

    // 시트가 없으면 생성
    if (!sheet) {
      createChatbotDataSheet();
    }

    const timestamp = new Date();
    const rowData = [
      timestamp.toLocaleString('ko-KR'), // 시간
      data.userId || 'anonymous',        // 사용자 ID
      data.userMessage,                  // 사용자 메시지
      data.botResponse,                  // 봇 응답
      data.sessionId || '',              // 세션 ID
      data.userAge || '',                // 사용자 연령대
      data.topic || '',                  // 주제 분류
      data.satisfaction || ''            // 만족도
    ];

    sheet.appendRow(rowData);

    Logger.log('챗봇 데이터가 성공적으로 저장되었습니다.');
    return { success: true, message: '데이터 저장 완료' };

  } catch (error) {
    Logger.log('에러 발생: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * 챗봇 데이터 시트 생성 및 헤더 설정
 */
function createChatbotDataSheet() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.insertSheet(SHEET_NAME);

    // 헤더 행 설정
    const headers = [
      '시간',
      '사용자ID',
      '사용자 메시지',
      '봇 응답',
      '세션ID',
      '연령대',
      '주제',
      '만족도'
    ];

    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1); // 헤더 고정

    // 컬럼 너비 자동 조정
    sheet.autoResizeColumns(1, headers.length);

    Logger.log('챗봇 데이터 시트가 생성되었습니다.');

  } catch (error) {
    Logger.log('시트 생성 에러: ' + error.toString());
  }
}

/**
 * 웹 앱으로 POST 요청을 받아 처리하는 함수
 * @param {Object} e - HTTP 요청 이벤트
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const result = saveChatbotData(data);

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('doPost 에러: ' + error.toString());

    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * GET 요청 처리 (테스트용)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      message: '유튜브 코칭 챗봇 데이터 연동 API',
      status: 'active',
      timestamp: new Date().toLocaleString('ko-KR')
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * 챗봇 데이터 분석을 위한 함수들
 */

/**
 * 일별 대화 통계 조회
 * @param {Date} date - 조회할 날짜
 */
function getDailyStats(date = new Date()) {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    const data = sheet.getDataRange().getValues();

    const targetDate = date.toLocaleDateString('ko-KR');
    let totalChats = 0;
    let uniqueUsers = new Set();
    let topicCount = {};

    data.slice(1).forEach(row => {
      const rowDate = new Date(row[0]).toLocaleDateString('ko-KR');

      if (rowDate === targetDate) {
        totalChats++;
        uniqueUsers.add(row[1]);

        const topic = row[6] || '기타';
        topicCount[topic] = (topicCount[topic] || 0) + 1;
      }
    });

    return {
      date: targetDate,
      totalChats,
      uniqueUsers: uniqueUsers.size,
      topTopics: Object.entries(topicCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
    };

  } catch (error) {
    Logger.log('통계 조회 에러: ' + error.toString());
    return { error: error.toString() };
  }
}

/**
 * 사용자 연령대별 통계
 */
function getAgeGroupStats() {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    const data = sheet.getDataRange().getValues();

    let ageGroups = {};

    data.slice(1).forEach(row => {
      const age = row[5] || '미분류';
      ageGroups[age] = (ageGroups[age] || 0) + 1;
    });

    return ageGroups;

  } catch (error) {
    Logger.log('연령대 통계 에러: ' + error.toString());
    return { error: error.toString() };
  }
}

/**
 * 자주 묻는 질문 분석
 * @param {number} limit - 상위 몇 개까지 조회할지
 */
function getFrequentQuestions(limit = 10) {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    const data = sheet.getDataRange().getValues();

    let questionCount = {};

    data.slice(1).forEach(row => {
      const question = row[2]; // 사용자 메시지
      if (question && question.length > 5) {
        // 간단한 키워드 추출 (실제로는 더 정교한 분석 필요)
        const keywords = question.toLowerCase()
          .replace(/[^\w\sㄱ-힣]/g, '')
          .split(/\s+/)
          .filter(word => word.length > 1);

        keywords.forEach(keyword => {
          questionCount[keyword] = (questionCount[keyword] || 0) + 1;
        });
      }
    });

    return Object.entries(questionCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([keyword, count]) => ({ keyword, count }));

  } catch (error) {
    Logger.log('자주 묻는 질문 분석 에러: ' + error.toString());
    return { error: error.toString() };
  }
}

/**
 * 만족도 분석
 */
function getSatisfactionStats() {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    const data = sheet.getDataRange().getValues();

    let satisfactionCount = {};
    let total = 0;

    data.slice(1).forEach(row => {
      const satisfaction = row[7];
      if (satisfaction) {
        satisfactionCount[satisfaction] = (satisfactionCount[satisfaction] || 0) + 1;
        total++;
      }
    });

    // 평균 계산 (숫자 만족도인 경우)
    let average = 0;
    if (total > 0) {
      const sum = Object.entries(satisfactionCount).reduce((acc, [rating, count]) => {
        const numRating = parseFloat(rating);
        return acc + (isNaN(numRating) ? 0 : numRating * count);
      }, 0);
      average = sum / total;
    }

    return {
      satisfactionCount,
      total,
      average: average.toFixed(2)
    };

  } catch (error) {
    Logger.log('만족도 분석 에러: ' + error.toString());
    return { error: error.toString() };
  }
}

/**
 * 테스트 데이터 생성 함수 (개발용)
 */
function createTestData() {
  const testData = [
    {
      userId: 'test_user_1',
      userMessage: '유튜브 채널을 어떻게 시작해야 하나요?',
      botResponse: '유튜브 채널 시작은 먼저 주제를 정하는 것부터 시작하세요...',
      sessionId: 'session_001',
      userAge: '40대',
      topic: '채널시작',
      satisfaction: '5'
    },
    {
      userId: 'test_user_2',
      userMessage: '영상 편집 프로그램 추천해주세요',
      botResponse: '초보자에게는 DaVinci Resolve나 CapCut을 추천드립니다...',
      sessionId: 'session_002',
      userAge: '50대',
      topic: '편집',
      satisfaction: '4'
    }
  ];

  testData.forEach(data => {
    saveChatbotData(data);
  });

  Logger.log('테스트 데이터가 생성되었습니다.');
}

/**
 * 초기 설정 함수
 */
function initialize() {
  createChatbotDataSheet();
  Logger.log('초기 설정이 완료되었습니다.');
}