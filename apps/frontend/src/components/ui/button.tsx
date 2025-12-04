import React from 'react'

export default function Button({ children, onClick, className = '' }: React.PropsWithChildren<{ onClick?: () => void; className?: string }>) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-md text-white bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] hover:opacity-95 ${className}`}
    >
      {children}
    </button>
  )
}
