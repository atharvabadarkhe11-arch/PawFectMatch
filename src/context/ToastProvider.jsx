'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa'

const ToastContext = createContext(null)

const toneStyles = {
  success: 'border-green-200 bg-green-50 text-green-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-purple-200 bg-purple-50 text-purple-800',
}

const toneIcons = {
  success: FaCheckCircle,
  error: FaExclamationCircle,
  info: FaInfoCircle,
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const showToast = useCallback(({ title, message, type = 'info', duration = 3500 }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    setToasts(prev => [...prev, { id, title, message, type }])
    window.setTimeout(() => removeToast(id), duration)
  }, [removeToast])

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-24 z-[100] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3">
        {toasts.map(toast => {
          const Icon = toneIcons[toast.type] || FaInfoCircle
          return (
            <div
              key={toast.id}
              className={`rounded-lg border p-4 shadow-xl backdrop-blur ${toneStyles[toast.type] || toneStyles.info}`}
              role="status"
            >
              <div className="flex items-start gap-3">
                <Icon className="mt-1 shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{toast.title}</p>
                  {toast.message && <p className="mt-1 text-sm opacity-80">{toast.message}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  className="rounded-full p-1 opacity-70 transition hover:bg-white/60 hover:opacity-100"
                  aria-label="Dismiss notification"
                >
                  <FaTimes size={12} aria-hidden="true" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
