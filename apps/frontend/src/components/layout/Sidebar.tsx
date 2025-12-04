import React from 'react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Dashboard' },
  { to: '/rfp/create', label: 'Create RFP' },
  { to: '/library', label: 'Content Library' },
  { to: '/vendors', label: 'Vendors' }
]

export default function Sidebar(){
  return (
    <aside className="w-64 border-r bg-white p-4 min-h-screen">
      <nav className="flex flex-col gap-2">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({isActive}) => `px-3 py-2 rounded-md text-sm ${isActive ? 'bg-gray-100 font-medium' : 'text-gray-700'}`}
          >
            {it.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
