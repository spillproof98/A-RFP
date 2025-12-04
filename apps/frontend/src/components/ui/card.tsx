import React from 'react'

export default function Card({ children, className = '' }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`card p-4 ${className}`.trim()}>{children}</div>
}
