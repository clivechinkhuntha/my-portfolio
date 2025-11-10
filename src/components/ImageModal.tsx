'use client'

import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface ImageModalProps {
  isOpen: boolean
  onClose: () => void
  imageUrl: string
  alt?: string
}

export default function ImageModal({ isOpen, onClose, imageUrl, alt = 'Image' }: ImageModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const modalRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isOpen) return

    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 50)

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }

      if (e.key === 'Tab' && modalRef.current) {
        const nodeList = modalRef.current.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])')
        const focusable = Array.from(nodeList) as HTMLElement[]
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKey)

    return () => {
      clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative bg-transparent transform transition-all duration-200 overflow-y-auto"
        style={{ maxWidth: '70vw', maxHeight: '60vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          onClick={onClose}
          aria-label="Close image"
          className="absolute top-2 right-2 z-20 bg-black bg-opacity-40 hover:bg-opacity-60 text-white rounded-full p-2 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="w-full h-full flex items-center justify-center">
          <img
            src={imageUrl}
            alt={alt}
            className="max-w-full max-h-full rounded-lg shadow-2xl object-contain"
            style={{ width: 'auto', height: 'auto' }}
          />
        </div>
      </div>
    </div>
  )
}