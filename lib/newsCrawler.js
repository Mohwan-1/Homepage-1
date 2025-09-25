/**
 * 네이버 최신뉴스 크롤링을 위한 Playwright 크롤러
 */

const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

class NaverNewsCrawler {
  constructor() {
    this.browser = null;
    this.page = null;
    this.newsDataPath = path.join(process.cwd(), 'data', 'news.json');
  }

  /**
   * 브라우저 초기화
   */
  async init() {
    try {
      this.browser = await chromium.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-blink-features=AutomationControlled'
        ]
      });

      this.page = await this.browser.newPage();

      // User-Agent 설정으로 봇 감지 우회
      await this.page.setExtraHTTPHeaders({
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      });

      console.log('Playwright 브라우저가 초기화되었습니다.');
    } catch (error) {
      console.error('브라우저 초기화 실패:', error);
      throw error;
    }
  }

  /**
   * 네이버 뉴스 크롤링
   */
  async crawlNews() {
    try {
      if (!this.page) {
        await this.init();
      }

      console.log('네이버 뉴스 페이지 접속 중...');

      // 네이버 뉴스 메인 페이지 접속
      await this.page.goto('https://news.naver.com/', {
        waitUntil: 'networkidle',
        timeout: 30000
      });

      // 페이지 로딩 대기
      await this.page.waitForTimeout(2000);

      console.log('뉴스 데이터 추출 중...');

      // 기사 리스트 추출
      const newsUrls = await this.page.evaluate(() => {
        const articles = [];
        const selectors = [
          'a[href*="news.naver.com/main/read"]',
          'a[href*="/article/"]'
        ];

        selectors.forEach(selector => {
          if (articles.length >= 8) return; // 여유분 확보

          const elements = document.querySelectorAll(selector);
          console.log(`선택자 ${selector}: ${elements.length}개 요소 발견`);

          elements.forEach((element) => {
            if (articles.length >= 8) return;

            const title = (element.textContent || element.innerText || '').trim();
            const url = element.href || '';

            if (title &&
                url &&
                title.length > 10 &&
                title.length < 200 &&
                url.includes('naver.com') &&
                !articles.find(a => a.title === title)) {

              articles.push({
                title: title.substring(0, 150),
                url: url,
                timestamp: new Date().toISOString()
              });

              console.log(`기사 링크 수집: ${title.substring(0, 50)}...`);
            }
          });
        });

        return articles;
      });

      console.log(`${newsUrls.length}개 기사 링크 수집 완료. 각 기사에서 이미지 추출 중...`);

      // 각 기사 페이지에서 이미지 추출
      const newsWithImages = [];
      for (let i = 0; i < Math.min(newsUrls.length, 6); i++) {
        const article = newsUrls[i];

        try {
          console.log(`${i + 1}번 기사 이미지 추출: ${article.title.substring(0, 30)}...`);

          // 각 기사 페이지로 이동
          await this.page.goto(article.url, {
            waitUntil: 'networkidle',
            timeout: 15000
          });

          await this.page.waitForTimeout(1000);

          // 기사 내부 이미지 추출
          const imageUrl = await this.page.evaluate(() => {
            // 기사 본문 내 이미지 선택자들
            const imageSelectors = [
              '#articleBodyContents img',
              '.end_photo_org img',
              '.news_end_body_container img',
              '.article_body img',
              '.se_component_wrap img',
              '[data-module="ArticlePhoto"] img',
              '.article_photo img'
            ];

            for (const selector of imageSelectors) {
              const images = document.querySelectorAll(selector);

              for (const img of images) {
                if (img.src &&
                    !img.src.includes('logo') &&
                    !img.src.includes('icon') &&
                    !img.src.includes('ad') &&
                    !img.src.includes('banner') &&
                    img.naturalWidth > 200 &&
                    img.naturalHeight > 150) {

                  console.log(`이미지 발견: ${img.src}`);
                  return img.src;
                }
              }
            }

            // 대체 방법: 모든 이미지 검색
            const allImages = document.querySelectorAll('img');
            for (const img of allImages) {
              if (img.src &&
                  !img.src.includes('logo') &&
                  !img.src.includes('icon') &&
                  !img.src.includes('ad') &&
                  !img.src.includes('banner') &&
                  !img.src.includes('profile') &&
                  img.naturalWidth > 250 &&
                  img.naturalHeight > 180) {

                console.log(`대체 이미지 발견: ${img.src}`);
                return img.src;
              }
            }

            return '';
          });

          // 이미지 URL 정제
          let finalImageUrl = imageUrl;
          if (finalImageUrl && finalImageUrl.startsWith('//')) {
            finalImageUrl = 'https:' + finalImageUrl;
          }

          newsWithImages.push({
            id: `news_${Date.now()}_${i}`,
            title: article.title,
            url: article.url,
            imageUrl: finalImageUrl || '',
            category: '일반',
            timestamp: article.timestamp,
            crawledAt: new Date().toISOString()
          });

          console.log(`이미지 추출 ${finalImageUrl ? '성공' : '실패'}: ${finalImageUrl ? finalImageUrl.substring(0, 50) + '...' : '없음'}`);

        } catch (error) {
          console.error(`기사 ${i + 1} 이미지 추출 실패:`, error.message);

          // 오류 시에도 기사는 포함 (이미지 없이)
          newsWithImages.push({
            id: `news_${Date.now()}_${i}`,
            title: article.title,
            url: article.url,
            imageUrl: '',
            category: '일반',
            timestamp: article.timestamp,
            crawledAt: new Date().toISOString()
          });
        }

        // 요청 간 딜레이
        await this.page.waitForTimeout(500);
      }

      console.log(`${newsWithImages.length}개의 뉴스 기사를 수집했습니다.`);
      return newsWithImages;

    } catch (error) {
      console.error('뉴스 크롤링 실패:', error);
      throw error;
    }
  }

  /**
   * 뉴스 데이터 정제
   */
  cleanNewsData(newsData) {
    const seen = new Set();
    const cleaned = [];

    newsData.forEach((article, index) => {
      // 제목 정제
      let title = article.title
        .replace(/\s+/g, ' ')
        .replace(/[^\w\s가-힣]/g, ' ')
        .trim();

      // 중복 제거 (제목 기준)
      if (!seen.has(title) && title.length > 5) {
        seen.add(title);

        // URL 정제
        let url = article.url;
        if (!url.startsWith('http')) {
          url = 'https://news.naver.com' + url;
        }

        cleaned.push({
          id: `news_${Date.now()}_${index}`,
          title,
          url,
          imageUrl: article.imageUrl || '',
          category: article.category || '일반',
          timestamp: article.timestamp || new Date().toISOString(),
          crawledAt: new Date().toISOString()
        });
      }
    });

    // 6개로 제한
    return cleaned.slice(0, 6);
  }

  /**
   * 뉴스 데이터를 파일에 저장
   */
  async saveNewsData(newsData) {
    try {
      // data 디렉토리 생성
      const dataDir = path.dirname(this.newsDataPath);
      await fs.mkdir(dataDir, { recursive: true });

      // 기존 데이터와 비교 후 업데이트
      const newsWithMeta = {
        lastUpdated: new Date().toISOString(),
        count: newsData.length,
        articles: newsData
      };

      await fs.writeFile(this.newsDataPath, JSON.stringify(newsWithMeta, null, 2), 'utf8');

      console.log(`뉴스 데이터가 저장되었습니다: ${this.newsDataPath}`);
      return newsWithMeta;

    } catch (error) {
      console.error('뉴스 데이터 저장 실패:', error);
      throw error;
    }
  }

  /**
   * 저장된 뉴스 데이터 읽기
   */
  async loadNewsData() {
    try {
      const data = await fs.readFile(this.newsDataPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.log('저장된 뉴스 데이터가 없습니다. 새로 크롤링합니다.');
      return null;
    }
  }

  /**
   * 브라우저 종료
   */
  async close() {
    if (this.browser) {
      await this.browser.close();
      console.log('브라우저가 종료되었습니다.');
    }
  }

  /**
   * 전체 뉴스 업데이트 프로세스
   */
  async updateNews() {
    try {
      console.log('=== 네이버 뉴스 업데이트 시작 ===');

      await this.init();
      const newsData = await this.crawlNews();
      const savedData = await this.saveNewsData(newsData);

      console.log('=== 뉴스 업데이트 완료 ===');
      console.log(`업데이트 시간: ${savedData.lastUpdated}`);
      console.log(`기사 수: ${savedData.count}개`);

      return savedData;

    } catch (error) {
      console.error('뉴스 업데이트 실패:', error);
      throw error;
    } finally {
      await this.close();
    }
  }
}

module.exports = NaverNewsCrawler;

// CLI에서 직접 실행할 때
if (require.main === module) {
  const crawler = new NaverNewsCrawler();
  crawler.updateNews()
    .then((data) => {
      console.log('크롤링 성공:', data);
      process.exit(0);
    })
    .catch((error) => {
      console.error('크롤링 실패:', error);
      process.exit(1);
    });
}