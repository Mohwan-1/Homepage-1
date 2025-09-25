/**
 * 뉴스 크롤러 테스트 스크립트
 * 수동으로 크롤러를 실행하여 테스트할 수 있습니다.
 */

const NaverNewsCrawler = require('../lib/newsCrawler');

async function testCrawler() {
  console.log('=== 네이버 뉴스 크롤러 테스트 시작 ===\n');

  const crawler = new NaverNewsCrawler();

  try {
    // 뉴스 업데이트 실행
    const result = await crawler.updateNews();

    console.log('\n=== 테스트 결과 ===');
    console.log('✅ 크롤링 성공!');
    console.log(`📊 수집된 기사 수: ${result.count}개`);
    console.log(`🕐 업데이트 시간: ${result.lastUpdated}`);

    if (result.articles && result.articles.length > 0) {
      console.log('\n📰 수집된 뉴스:');
      result.articles.forEach((article, index) => {
        console.log(`\n${index + 1}. [${article.category}] ${article.title}`);
        console.log(`   🔗 ${article.url}`);
      });
    }

    console.log('\n=== 저장된 파일 확인 ===');
    console.log('📁 data/news.json 파일에 저장되었습니다.');

  } catch (error) {
    console.error('\n❌ 테스트 실패:');
    console.error(error.message);
    console.error('\n디버그 정보:');
    console.error(error.stack);
  }

  console.log('\n=== 테스트 완료 ===');
}

// 실행
if (require.main === module) {
  testCrawler()
    .then(() => {
      console.log('\n테스트 완료. 프로세스를 종료합니다.');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n치명적 오류:', error);
      process.exit(1);
    });
}

module.exports = testCrawler;