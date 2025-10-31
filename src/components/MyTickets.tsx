import React, { useEffect, useState } from 'react'
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore'
import { Link } from 'react-router-dom'
import { auth, db } from '@/lib/firebase'

type Ticket = {
  id: string
  title?: string
  platform?: string
  issueType?: string
  status?: string
  createdAt?: any
}

export default function MyTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const load = async () => {
      const user = auth.currentUser
      if (!user) return
      setLoading(true)
      try {
        const q = query(collection(db, 'tickets'), where('creatorUid', '==', user.uid), orderBy('createdAt', 'desc'))
        const snap = await getDocs(q)
        setTickets(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })))
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h3 className="text-lg font-semibold mb-3">My Tickets</h3>
      {tickets.length === 0 && <div>No tickets yet.</div>}
      <ul>
        {tickets.map(t => (
          <li key={t.id} className="border p-3 mb-2 rounded">
            <Link to={`/tickets/${t.id}`} className="font-semibold">{t.title || 'Ticket'}</Link>
            <div className="text-sm text-gray-600">{t.status} • {t.issueType}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
