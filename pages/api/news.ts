import { NextApiRequest, NextApiResponse } from 'next'
import fs from 'fs/promises'
import path from 'path'

const NaverNewsCrawler = require('../../lib/newsCrawler')

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      // 저장된 뉴스 데이터 경로
      const newsDataPath = path.join(process.cwd(), 'data', 'news.json')

      try {
        // 기존 뉴스 데이터 읽기
        const data = await fs.readFile(newsDataPath, 'utf8')
        const newsData = JSON.parse(data)

        // 데이터가 1시간 이내인지 확인
        const lastUpdated = new Date(newsData.lastUpdated)
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)

        if (lastUpdated > oneHourAgo) {
          // 1시간 이내 데이터면 캐시된 데이터 반환
          return res.status(200).json({
            success: true,
            cached: true,
            data: newsData
          })
        } else {
          // 1시간 지났으면 새로 크롤링
          console.log('뉴스 데이터가 1시간 지남. 새로 크롤링 시작...')
          const crawler = new NaverNewsCrawler()
          const freshData = await crawler.updateNews()

          return res.status(200).json({
            success: true,
            cached: false,
            data: freshData
          })
        }

      } catch (fileError) {
        // 파일이 없으면 새로 크롤링
        console.log('뉴스 데이터 파일이 없음. 새로 크롤링 시작...')
        const crawler = new NaverNewsCrawler()
        const newData = await crawler.updateNews()

        return res.status(200).json({
          success: true,
          cached: false,
          data: newData
        })
      }

    } catch (error) {
      console.error('뉴스 API 에러:', error)
      return res.status(500).json({
        success: false,
        error: '뉴스 데이터를 가져오는 중 오류가 발생했습니다.',
        details: error.message
      })
    }
  }

  else if (req.method === 'POST') {
    // 수동으로 뉴스 업데이트 강제 실행
    try {
      console.log('수동 뉴스 업데이트 요청...')
      const crawler = new NaverNewsCrawler()
      const newData = await crawler.updateNews()

      return res.status(200).json({
        success: true,
        message: '뉴스가 성공적으로 업데이트되었습니다.',
        data: newData
      })

    } catch (error) {
      console.error('수동 뉴스 업데이트 실패:', error)
      return res.status(500).json({
        success: false,
        error: '뉴스 업데이트 중 오류가 발생했습니다.',
        details: error.message
      })
    }
  }

  else {
    res.status(405).json({ error: 'Method not allowed' })
  }
}