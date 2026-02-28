import { useState, useEffect } from 'react'

export default function DealBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 1,
    hours: 3,
    minutes: 8,
    seconds: 30
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
          if (minutes < 0) {
            minutes = 59
            hours--
            if (hours < 0) {
              hours = 23
              days--
            }
          }
        }
        return { days, hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div className="deal-banner">
      <span className="deal-text">Comfort Rush Deal, Ends In:</span>
      <div className="countdown">
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.days)}</span>
          <span className="countdown-unit">Day</span>
        </div>
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.hours)}</span>
          <span className="countdown-unit">Hours</span>
        </div>
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.minutes)}</span>
          <span className="countdown-unit">Min</span>
        </div>
        <div className="countdown-box">
          <span className="countdown-num">{pad(timeLeft.seconds)}</span>
          <span className="countdown-unit">Sec</span>
        </div>
      </div>
    </div>
  )
}
