// Small pop-up messages ("Request saved", errors...).
import { createContext, useCallback, useState } from 'react'

export const ToastContext = createContext(() => {})

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback((message, kind = 'ok') => {
    const id = Math.random()
    setToasts((list) => [...list, { id, message, kind }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3800)
  }, [])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed bottom-10 right-4 z-[60] flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className={`fade-up max-w-sm rounded-xl border px-4 py-2.5 text-sm shadow-xl ${t.kind === 'err' ? 'border-red-500/30 bg-red-950/80 text-red-200' : 'border-line bg-panel2'}`}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
