
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { db, storage } from '@/lib/firebase'
import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { getIssueLabel } from '@/lib/issueTypes'
import { useLanguage } from '@/contexts/LanguageContext'

type TicketDoc = {
  id: string
  title: string
  description?: string | null
  status: string
  assigneeUid?: string | null
  creatorUid?: string | null
  issueType?: string | null
  issueLabel?: string | null
  platform?: string | null
  link?: string | null
  attachments?: Array<Attachment>
}

type Attachment = {
  url: string
  name: string
  contentType?: string
  size?: number
  uploadedAt?: string
  uploaderUid?: string
}

type UserInfo = {
  displayName?: string | null
  email?: string | null
}

const TicketDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const { t } = useLanguage()
  const [ticket, setTicket] = useState<TicketDoc | null>(null)
  const [creatorInfo, setCreatorInfo] = useState<UserInfo | null>(null)
  const [assigneeInfo, setAssigneeInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null)
  const [agents, setAgents] = useState<Array<{ uid: string; label: string }>>([])
  const [assigning, setAssigning] = useState(false)
  const [assignError, setAssignError] = useState<string | null>(null)
  const [assignSuccess, setAssignSuccess] = useState<string | null>(null)
  const [selectedAssignee, setSelectedAssignee] = useState<string>('')

  const loadTicket = useCallback(async () => {
    if (!id) return
    setLoading(true)
    const snap = await getDoc(doc(db, 'tickets', id))
    if (snap.exists()) {
      const data = snap.data() as TicketDoc
      setTicket({ id: snap.id, ...data })
    }
    setLoading(false)
  }, [id])

  useEffect(() => {
    loadTicket()
  }, [loadTicket])

  useEffect(() => {
    const loadUserInfo = async (uid: string | null | undefined, setter: (info: UserInfo | null) => void) => {
      if (!uid) {
        setter(null)
        return
      }
      try {
        const snap = await getDocs(query(collection(db, 'users'), where('__name__', '==', uid)))
        if (!snap.empty) {
          const data = snap.docs[0].data() as UserInfo
          setter({ displayName: data.displayName ?? null, email: data.email ?? null })
          return
        }
      } catch (err) {
        console.error('Failed to load user info', err)
      }
      setter(null)
    }

    if (!ticket) return
    loadUserInfo(ticket.creatorUid, setCreatorInfo)
    loadUserInfo(ticket.assigneeUid, setAssigneeInfo)
  }, [ticket])

  useEffect(() => {
    setSelectedAssignee(ticket?.assigneeUid ?? '')
  }, [ticket?.assigneeUid])

  useEffect(() => {
    const loadAgents = async () => {
      if (!user || user.role !== 'admin') {
        setAgents([])
        return
      }

      try {
        const snap = await getDocs(query(collection(db, 'users'), where('role', '==', 'agent')))
        const options = snap.docs.map(docSnap => {
          const data = docSnap.data() as { displayName?: string | null; email?: string | null }
          const label = data.displayName || data.email || docSnap.id
          return { uid: docSnap.id, label }
        })
        setAgents(options)
      } catch (err) {
        console.error('Failed to load agents list', err)
        setAgents([])
      }
    }

    loadAgents()
  }, [user])

  const showUpload =
    !!ticket &&
    !!user &&
    ticket.creatorUid === user.uid &&
    (ticket.issueType?.toLowerCase() === 'add_new_item' ||
      ticket.issueType?.toLowerCase().includes('add new item'))

  const formattedIssueType = useMemo(() => getIssueLabel(ticket?.issueType ?? ticket?.issueLabel), [ticket?.issueType, ticket?.issueLabel])

  const formattedStatus = useMemo(() => {
    if (!ticket?.status) return '—'
    return ticket.status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  }, [ticket?.status])

  const normalizedLink = useMemo(() => {
    if (!ticket?.link) return ''
    if (/^https?:\/\//i.test(ticket.link)) return ticket.link
    return `https://${ticket.link}`
  }, [ticket?.link])

  const updateTicket = useCallback(
    async (patch: Record<string, unknown>) => {
      if (!id) return
      await updateDoc(doc(db, 'tickets', id), {
        ...patch,
        updatedAt: serverTimestamp(),
      })
      await loadTicket()
    },
    [id, loadTicket]
  )

  const handleAssign = async () => {
    if (!id) return
    if (!selectedAssignee) {
      setAssignError('Please choose an agent to assign this ticket.')
      setAssignSuccess(null)
      return
    }
    setAssigning(true)
    setAssignError(null)
    setAssignSuccess(null)

    try {
      await updateDoc(doc(db, 'tickets', id), {
        assigneeUid: selectedAssignee,
        status: ticket?.status === 'open' ? 'in_progress' : ticket?.status ?? 'open',
        updatedAt: serverTimestamp(),
      })
      setAssignSuccess('Ticket assigned successfully.')
      await loadTicket()
    } catch (err: any) {
      console.error('Failed to assign ticket', err)
      setAssignError(err?.message ?? 'Failed to assign ticket.')
    } finally {
      setAssigning(false)
    }
  }

  const handleUpload = async (files: FileList | null) => {
    if (!files || !id || !user) return
    const filesArray = Array.from(files)
    if (filesArray.length === 0) return

    setUploadError(null)
    setUploadSuccess(null)
    setUploading(true)

    try {
      const uploads: Attachment[] = []
      for (const file of filesArray) {
        if (!file.type.startsWith('image/')) {
          throw new Error(`${file.name} is not an image file.`)
        }
        if (file.size > 10 * 1024 * 1024) {
          throw new Error(`${file.name} exceeds the 10MB limit.`)
        }

        const fileRef = ref(storage, `tickets/${id}/${Date.now()}-${file.name}`)
        const snapshot = await uploadBytes(fileRef, file, {
          contentType: file.type,
        })
        const url = await getDownloadURL(snapshot.ref)
        uploads.push({
          url,
          name: file.name,
          contentType: file.type,
          size: file.size,
          uploadedAt: new Date().toISOString(),
          uploaderUid: user.uid,
        })
      }

      await updateDoc(doc(db, 'tickets', id), {
        attachments: arrayUnion(...uploads),
        updatedAt: serverTimestamp(),
      })
      setUploadSuccess(`${uploads.length} image${uploads.length > 1 ? 's' : ''} uploaded successfully.`)
      await loadTicket()
    } catch (err: any) {
      console.error('Upload failed', err)
      setUploadError(err?.message ?? 'Failed to upload attachments.')
    } finally {
      setUploading(false)
    }
  }

  if (loading || !ticket) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-slate-50 px-6 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm text-slate-500 shadow-sm">
          Loading ticket details...
        </div>
      </div>
    )
  }

  const isPrivileged = user && (user.role === 'agent' || user.role === 'admin')
  const attachments = ticket.attachments ?? []
  const creatorLabel = creatorInfo?.displayName || creatorInfo?.email || ticket.creatorUid || 'Unknown'
  const assigneeLabel = ticket.assigneeUid
    ? assigneeInfo?.displayName || assigneeInfo?.email || ticket.assigneeUid
    : 'Unassigned'

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="rounded-3xl border border-slate-200 bg-white px-8 py-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{ticket.title}</h1>
              <p className="mt-2 max-w-3xl text-sm text-slate-500">{ticket.description || 'No description provided.'}</p>
            </div>
            <div className="flex flex-col items-end gap-2 text-sm text-slate-500">
              {ticket.platform && (
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
                  {ticket.platform}
                </span>
              )}
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
                {formattedStatus}
              </span>
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-1 gap-4 text-sm text-slate-600 sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-slate-800">Issue type</dt>
              <dd className="mt-1 capitalize">{formattedIssueType}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">Creator</dt>
              <dd className="mt-1">{creatorLabel}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">Assignee</dt>
              <dd className="mt-1">{assigneeLabel}</dd>
            </div>
            {isPrivileged && ticket.link && (
              <div>
                <dt className="font-semibold text-slate-800">Link</dt>
                <dd className="mt-1">
                  <a
                    href={normalizedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-700 hover:text-amber-800 underline underline-offset-2"
                  >
                    {ticket.link}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </header>

        {isPrivileged && (
          <section className="rounded-3xl border border-indigo-100 bg-white px-8 py-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{t('detail.agentActions')}</h2>
            <p className="mt-1 text-sm text-slate-500">{t('tickets.adminDashboard.subtitle')}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={async () => {
                  try {
                    await runTransaction(db, async transaction => {
                      if (!id) throw new Error('Missing ticket id')
                      const ticketRef = doc(db, 'tickets', id)
                      const snap = await transaction.get(ticketRef)
                      if (!snap.exists()) throw new Error('Ticket not found')
                      const data = snap.data() as TicketDoc
                      if (data.assigneeUid) throw new Error('Ticket already claimed.')
                      transaction.update(ticketRef, {
                        assigneeUid: user?.uid ?? null,
                        status: 'in_progress',
                        updatedAt: serverTimestamp(),
                      })
                    })
                    await loadTicket()
                  } catch (err: any) {
                    alert(err?.message ?? 'Failed to claim ticket.')
                  }
                }}
                className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-amber-600 transition-colors"
              >
                {t('hero.secondary')}
              </button>
              <button
                onClick={() => updateTicket({ status: 'closed' })}
                className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-600 transition-colors"
              >
                {t('tickets.stats.closedSuffix')}
              </button>
            </div>
          </section>
        )}

        {user?.role === 'admin' && (
          <section className="rounded-3xl border border-amber-200 bg-white px-8 py-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{t('detail.assign.title')}</h2>
            <p className="mt-1 text-sm text-slate-500">{t('detail.assign.subtitle')}</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <select
                value={selectedAssignee}
                onChange={event => setSelectedAssignee(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200 sm:w-72"
              >
                <option value="">{t('detail.assign.unassigned')}</option>
                {agents.map(agent => (
                  <option key={agent.uid} value={agent.uid}>
                    {agent.label}
                  </option>
                ))}
              </select>
              <button
                onClick={handleAssign}
                disabled={assigning}
                className="w-full rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-amber-400 sm:w-auto"
              >
                {assigning ? t('detail.assign.assigning') : t('detail.assign.update')}
              </button>
            </div>
            {assignError && (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {assignError}
              </div>
            )}
            {assignSuccess && (
              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                {assignSuccess}
              </div>
            )}
            {agents.length === 0 && (
              <div className="mt-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-500">
                {t('detail.assign.noAgents')}
              </div>
            )}
          </section>
        )}

        <section className="rounded-3xl border border-slate-200 bg-white px-8 py-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{t('detail.attachments.title')}</h2>
          <p className="mt-1 text-sm text-slate-500">{t('detail.attachments.subtitle')}</p>

          {attachments.length > 0 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {attachments.map((file, idx) => (
                <a
                  key={`${file.url}-${idx}`}
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg"
                >
                  {file.contentType?.startsWith('image/') ? (
                    <img src={file.url} alt={file.name} className="h-44 w-full object-cover transition-transform duration-200 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-44 w-full items-center justify-center bg-slate-100 text-xs text-slate-600">
                      {file.name}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-3 py-2 text-xs text-white">
                    <div className="truncate">{file.name}</div>
                    <div className="text-[10px] uppercase tracking-wide">
                      {file.size ? `${Math.round(file.size / 1024)} KB` : ''}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
              {t('detail.attachments.empty')}
            </div>
          )}

          {showUpload && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/60 px-5 py-4">
              <h3 className="text-sm font-semibold text-amber-800">{t('detail.upload.title')}</h3>
              <p className="mt-1 text-xs text-amber-700">{t('detail.upload.subtitle')}</p>
              <label className="mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-amber-300 border-dashed bg-white/70 px-4 py-6 text-sm font-medium text-amber-700 hover:bg-white transition">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={e => {
                    const { files } = e.target
                    handleUpload(files)
                    e.target.value = ''
                  }}
                />
                <span>{uploading ? t('t.uploading') ?? 'Uploading...' : t('detail.upload.cta')}</span>
                <span className="text-[11px] font-normal text-amber-600">{t('detail.upload.hint')}</span>
              </label>
              {uploadError && <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{uploadError}</div>}
              {uploadSuccess && <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">{uploadSuccess}</div>}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default TicketDetail
