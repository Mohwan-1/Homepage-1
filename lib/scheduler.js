/**
 * 뉴스 자동 업데이트 스케줄러
 * 1시간마다 네이버 뉴스를 크롤링하여 업데이트
 */

const NaverNewsCrawler = require('./newsCrawler');

class NewsScheduler {
  constructor() {
    this.intervalId = null;
    this.crawler = new NaverNewsCrawler();
    this.isRunning = false;
  }

  /**
   * 스케줄러 시작 (1시간 간격)
   */
  start() {
    if (this.isRunning) {
      console.log('뉴스 스케줄러가 이미 실행 중입니다.');
      return;
    }

    console.log('📰 뉴스 자동 업데이트 스케줄러 시작 (1시간 간격)');

    // 즉시 첫 번째 업데이트 실행
    this.updateNews();

    // 1시간(3600000ms)마다 실행
    this.intervalId = setInterval(() => {
      this.updateNews();
    }, 3600000); // 1시간 = 3600000ms

    this.isRunning = true;
  }

  /**
   * 스케줄러 중지
   */
  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      this.isRunning = false;
      console.log('뉴스 자동 업데이트 스케줄러가 중지되었습니다.');
    }
  }

  /**
   * 뉴스 업데이트 실행
   */
  async updateNews() {
    try {
      const currentTime = new Date().toLocaleString('ko-KR');
      console.log(`\n=== 자동 뉴스 업데이트 시작: ${currentTime} ===`);

      const result = await this.crawler.updateNews();

      console.log(`✅ 뉴스 업데이트 완료: ${result.count}개 기사`);
      console.log(`📅 다음 업데이트: ${new Date(Date.now() + 3600000).toLocaleString('ko-KR')}`);

      return result;

    } catch (error) {
      console.error('❌ 자동 뉴스 업데이트 실패:', error.message);

      // 에러가 발생해도 스케줄러는 계속 실행
      // 다음 업데이트 시도에서 성공할 수 있음
    }
  }

  /**
   * 스케줄러 상태 확인
   */
  getStatus() {
    return {
      isRunning: this.isRunning,
      intervalId: this.intervalId,
      nextUpdate: this.isRunning
        ? new Date(Date.now() + 3600000).toLocaleString('ko-KR')
        : null
    };
  }
}

// 전역 스케줄러 인스턴스
let globalScheduler = null;

/**
 * 스케줄러 시작
 */
function startNewsScheduler() {
  if (!globalScheduler) {
    globalScheduler = new NewsScheduler();
  }
  globalScheduler.start();
  return globalScheduler;
}

/**
 * 스케줄러 중지
 */
function stopNewsScheduler() {
  if (globalScheduler) {
    globalScheduler.stop();
  }
}

/**
 * 스케줄러 상태 확인
 */
function getSchedulerStatus() {
  return globalScheduler ? globalScheduler.getStatus() : { isRunning: false };
}

module.exports = {
  NewsScheduler,
  startNewsScheduler,
  stopNewsScheduler,
  getSchedulerStatus
};

// CLI에서 직접 실행할 때
if (require.main === module) {
  console.log('뉴스 스케줄러를 직접 실행합니다...');

  const scheduler = startNewsScheduler();

  // Ctrl+C로 종료할 때 스케줄러 정리
  process.on('SIGINT', () => {
    console.log('\n스케줄러를 종료합니다...');
    stopNewsScheduler();
    process.exit(0);
  });

  console.log('스케줄러가 시작되었습니다. Ctrl+C로 종료하세요.');
}