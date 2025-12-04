import React from 'react'

export default function ComparePage(){
  // stubbed: replace with API-driven comparison
  const proposals = [
    { vendor: 'Vendor A', score: 86, price: '$120k', notes: 'Strong technical approach' },
    { vendor: 'Vendor B', score: 77, price: '$100k', notes: 'Lower price, slower timeline' }
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Compare Proposals</h2>
      <div className="grid grid-cols-2 gap-4">
        {proposals.map((p, i) => (
          <div key={i} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.vendor}</div>
                <div className="text-sm text-muted">{p.notes}</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold">{p.score}</div>
                <div className="text-sm text-muted">{p.price}</div>
              </div>
            </div>
            <div className="mt-3">
              <button className="px-3 py-2 bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] text-white rounded">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
