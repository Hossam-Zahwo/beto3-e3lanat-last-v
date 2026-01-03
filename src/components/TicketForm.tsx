import React, { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'
import { ISSUE_TYPES, ISSUE_LABEL_MAP, IssueValue, getIssueLabel } from '@/lib/issueTypes'
import { resolveAssigneeForIssue } from '@/lib/agentAssignments'

const PLATFORMS = ['Amazon', 'Jumia', 'Noon'] as const

export default function TicketForm() {
  const [platform, setPlatform] = useState<null | typeof PLATFORMS[number]>(null)
  const [issueType, setIssueType] = useState<IssueValue>(ISSUE_TYPES[0].value)
  const [description, setDescription] = useState('')
  const [link, setLink] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const user = auth.currentUser
    if (!user) {
      setError('You must be logged in to create a ticket.')
      return
    }

    if (!platform) {
      setError('Please select a platform.')
      return
    }

    setLoading(true)
    try {
      const issueLabel = ISSUE_LABEL_MAP[issueType] ?? getIssueLabel(issueType)
      const title = `${platform} - ${issueLabel}`

      await addDoc(collection(db, 'tickets'), {
        title,
        platform,
        issueType,
        issueLabel,
        description: description || null,
        link: link.trim() || null,
        status: 'open',
        priority: 'medium',
        creatorUid: user.uid,
        assigneeUid: resolveAssigneeForIssue(issueType) || null,
        createdAt: serverTimestamp(),
      })

      setSuccess('Ticket created successfully.')
      setDescription('')
      setLink('')
      setIssueType(ISSUE_TYPES[0].value)
      setPlatform(null)
    } catch (err: any) {
      console.error(err)
      setError(err?.message || 'Failed to create ticket.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-4">
      <h3 className="text-lg font-semibold mb-4">Create Support Ticket</h3>

      {/* Platform selection as 3 circles */}
      <div className="flex justify-center gap-8 mb-6">
        {PLATFORMS.map(p => (
          <button
            type="button"
            key={p}
            onClick={() => setPlatform(p)}
            className={`w-24 h-24 flex items-center justify-center rounded-full border-2 text-lg font-bold shadow transition-all duration-150
              ${platform === p ? 'bg-blue-600 text-white border-blue-700 scale-110' : 'bg-white text-blue-700 border-blue-300 hover:bg-blue-50'}`}
            aria-pressed={platform === p}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Show rest of form only after platform is selected */}
      {platform && (
        <>
          <label className="block mb-2">
            <div className="text-sm mb-1">Issue Type</div>
            <select
              value={issueType}
              onChange={e => setIssueType(e.target.value as IssueValue)}
              className="w-full border p-2"
            >
              {ISSUE_TYPES.map(issue => (
                <option key={issue.value} value={issue.value}>
                  {issue.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block mb-3">
            <div className="text-sm mb-1">Extra details (optional)</div>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add more details if needed"
              rows={5}
              className="w-full border p-2"
            />
          </label>
          <label className="block mb-3">
            <div className="text-sm mb-1">Link (optional)</div>
            <input
              type="url"
              value={link}
              onChange={e => setLink(e.target.value)}
              placeholder="https://example.com"
              className="w-full border p-2"
            />
          </label>

          <div>
            <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
              {loading ? 'Creating...' : 'Create Ticket'}
            </button>
          </div>
        </>
      )}

      {error && <div className="text-red-600 mt-2">{error}</div>}
      {success && <div className="text-green-600 mt-2">{success}</div>}
    </form>
  )
}
