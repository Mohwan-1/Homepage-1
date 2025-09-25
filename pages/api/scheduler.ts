import { NextApiRequest, NextApiResponse } from 'next'

const { startNewsScheduler, stopNewsScheduler, getSchedulerStatus } = require('../../lib/scheduler')

// 서버 시작시 자동으로 스케줄러 실행
let schedulerStarted = false

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    // 스케줄러 상태 확인
    const status = getSchedulerStatus()

    return res.status(200).json({
      success: true,
      scheduler: status,
      serverStarted: schedulerStarted
    })
  }

  else if (req.method === 'POST') {
    const { action } = req.body

    try {
      if (action === 'start') {
        // 스케줄러 시작
        const scheduler = startNewsScheduler()
        schedulerStarted = true

        return res.status(200).json({
          success: true,
          message: '뉴스 스케줄러가 시작되었습니다.',
          scheduler: scheduler.getStatus()
        })

      } else if (action === 'stop') {
        // 스케줄러 중지
        stopNewsScheduler()
        schedulerStarted = false

        return res.status(200).json({
          success: true,
          message: '뉴스 스케줄러가 중지되었습니다.',
          scheduler: getSchedulerStatus()
        })

      } else {
        return res.status(400).json({
          success: false,
          error: 'Invalid action. Use "start" or "stop".'
        })
      }

    } catch (error) {
      console.error('스케줄러 제어 에러:', error)
      return res.status(500).json({
        success: false,
        error: '스케줄러 제어 중 오류가 발생했습니다.',
        details: error.message
      })
    }
  }

  else {
    res.status(405).json({ error: 'Method not allowed' })
  }
}

// 서버 시작시 자동으로 스케줄러 실행
if (!schedulerStarted) {
  console.log('🚀 서버 시작: 뉴스 스케줄러 자동 실행')
  startNewsScheduler()
  schedulerStarted = true
}