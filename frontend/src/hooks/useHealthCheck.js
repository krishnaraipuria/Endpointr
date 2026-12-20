// Pings the backend every 20s so the status bar can show Online / Server offline.
import { useEffect, useState } from 'react'
import { healthcheckApi } from '../api'

export function useHealthCheck(intervalMs = 20000) {
  const [online, setOnline] = useState(true)
  useEffect(() => {
    const ping = () => healthcheckApi.check().then(() => setOnline(true)).catch(() => setOnline(false))
    ping()
    const timer = setInterval(ping, intervalMs)
    return () => clearInterval(timer)
  }, [intervalMs])
  return online
}
