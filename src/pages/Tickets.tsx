
import React, { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { db } from '@/lib/firebase'
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { ISSUE_TYPES, ISSUE_LABEL_MAP, IssueValue, getIssueLabel } from '@/lib/issueTypes'
import { resolveAssigneeForIssue } from '@/lib/agentAssignments'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/contexts/LanguageContext'

const PLATFORM_CONFIG = [
  { id: 'amazon', label: 'Amazon', gradient: 'from-[#0F0F0F] to-[#0F0F0F]', accent: 'border-zinc-800', logoSrc: '/amazon.png' },
  { id: 'noon', label: 'Noon', gradient: 'from-[#F4DF08] to-[#F4DF08]', accent: 'border-yellow-200', logoSrc: '/noon.png' },
  { id: 'jumia', label: 'Jumia', gradient: 'from-[#FF9900] to-[#FF9900]', accent: 'border-orange-200', logoSrc: '/jumia.png' },
] as const

type PlatformId = typeof PLATFORM_CONFIG[number]['id']
type Ticket = {
  id: string
  title: string
  description: string
  link?: string | null
  status: string
  creatorUid: string
  issueType?: string
  issueLabel?: string
  platform?: string
  assigneeUid?: string
  createdAt?: any
}

type UserInfo = { email?: string; displayName?: string }
type PlatformSelection = { issueType: IssueValue; description: string; link: string }

type ClientStat = {
  uid: string
  ticketCount: number
  displayName?: string
  email?: string
}

type AgentStat = {
  uid: string
  closedCount: number
  displayName?: string
  email?: string
}

const FALLBACK_ISSUE: IssueValue = ISSUE_TYPES[0]?.value ?? ('add_new_item' as IssueValue)

const Tickets = () => {
  const { user, authError } = useAuth()
  const { t } = useLanguage()
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [creatorInfo, setCreatorInfo] = useState<Record<string, UserInfo>>({})
  const [ticketError, setTicketError] = useState<string | null>(null)
  const [ticketSuccess, setTicketSuccess] = useState<string | null>(null)
  const [submittingPlatform, setSubmittingPlatform] = useState<PlatformId | null>(null)
  const [clientStats, setClientStats] = useState<ClientStat[]>([])
  const [agentStats, setAgentStats] = useState<AgentStat[]>([])
  const [allClientStats, setAllClientStats] = useState<ClientStat[]>([])
  const [allAgentStats, setAllAgentStats] = useState<AgentStat[]>([])
  const [showAllClients, setShowAllClients] = useState(false)
  const [showAllAgents, setShowAllAgents] = useState(false)
  const [platformSelections, setPlatformSelections] = useState<Record<PlatformId, PlatformSelection>>(() =>
    PLATFORM_CONFIG.reduce((acc, platform) => {
      acc[platform.id] = { issueType: FALLBACK_ISSUE, description: '', link: '' }
      return acc
    }, {} as Record<PlatformId, PlatformSelection>)
  )
  const navigate = useNavigate()
  const canCreateTickets =
    !!user && (user.role === 'client' || user.role === 'admin' || user.role === 'agent')

  // Fetch tickets and, for admin/agent, fetch creator info for each ticket
  const load = useCallback(async () => {
    if (!user) return
    let q
    if (user.role === 'admin') {
      q = query(collection(db, 'tickets'), orderBy('createdAt', 'desc'))
    } else if (user.role === 'agent') {
      q = query(collection(db, 'tickets'), where('assigneeUid', '==', user.uid))
    } else {
      q = query(collection(db, 'tickets'), where('creatorUid', '==', user.uid))
    }
    const snap = await getDocs(q)
    const ticketList = snap.docs.map(docSnap => {
      const data = (docSnap.data() as Record<string, any>) || {}
      return { id: docSnap.id, ...data } as Ticket
    })
    setTickets(ticketList)

    // For admin/agent, fetch creator info for each ticket
    if (user.role === 'admin' || user.role === 'agent') {
      const uids = Array.from(
        new Set(
          ticketList.flatMap(t => [t.creatorUid, t.assigneeUid].filter(Boolean) as string[])
        )
      )
      const info: Record<string, UserInfo> = {}
      await Promise.all(
        uids.map(async uid => {
          try {
            const userDoc = await getDocs(query(collection(db, 'users'), where('__name__', '==', uid)))
            if (!userDoc.empty) {
              const d = userDoc.docs[0].data()
              info[uid] = { email: d.email, displayName: d.displayName }
            }
          } catch (e) {
            info[uid] = {}
          }
        })
      )
      setCreatorInfo(info)

      if (user.role === 'admin') {
        const clientCounts = new Map<string, number>()
        const agentCounts = new Map<string, number>()

        ticketList.forEach(t => {
          if (t.creatorUid) {
            clientCounts.set(t.creatorUid, (clientCounts.get(t.creatorUid) ?? 0) + 1)
          }
          if (t.assigneeUid && t.status === 'closed') {
            agentCounts.set(t.assigneeUid, (agentCounts.get(t.assigneeUid) ?? 0) + 1)
          }
        })

        const allClients = Array.from(clientCounts.entries())
          .map(([uid, ticketCount]) => ({
            uid,
            ticketCount,
            displayName: info[uid]?.displayName,
            email: info[uid]?.email,
          }))
          .sort((a, b) => b.ticketCount - a.ticketCount)

        const allAgents = Array.from(agentCounts.entries())
          .map(([uid, closedCount]) => ({
            uid,
            closedCount,
            displayName: info[uid]?.displayName,
            email: info[uid]?.email,
          }))
          .sort((a, b) => b.closedCount - a.closedCount)

        setAllClientStats(allClients)
        setAllAgentStats(allAgents)
        setClientStats(allClients.slice(0, 5))
        setAgentStats(allAgents.slice(0, 5))
      } else {
        setClientStats([])
        setAgentStats([])
        setAllClientStats([])
        setAllAgentStats([])
        setShowAllClients(false)
        setShowAllAgents(false)
      }
    } else {
      setClientStats([])
      setAgentStats([])
      setAllClientStats([])
      setAllAgentStats([])
      setShowAllClients(false)
      setShowAllAgents(false)
    }
  }, [user])

  useEffect(() => {
    load()
  }, [load])

  const handleSelectionChange = (platformId: PlatformId, field: keyof PlatformSelection, value: string) => {
    setPlatformSelections(prev => ({
      ...prev,
      [platformId]: {
        ...prev[platformId],
        [field]: field === 'issueType' ? (value as IssueValue) : value,
      },
    }))
  }

  const createTicket = async (platformId: PlatformId) => {
    if (!user) return
    const selection = platformSelections[platformId]
    if (!selection) return

    setTicketError(null)
    setTicketSuccess(null)
    setSubmittingPlatform(platformId)

    try {
      const issueLabel = getIssueLabel(selection.issueType)
      const platformMeta = PLATFORM_CONFIG.find(p => p.id === platformId)
      const platformLabel = platformMeta?.label ?? platformId
      const defaultAssignee = resolveAssigneeForIssue(selection.issueType)

      await addDoc(collection(db, 'tickets'), {
        title: `${platformLabel} - ${issueLabel}`,
        description: selection.description || null,
        link: selection.link.trim() || null,
        issueType: selection.issueType,
        issueLabel,
        platform: platformLabel,
        status: 'open',
        creatorUid: user.uid,
        assigneeUid: defaultAssignee || null,
        createdAt: serverTimestamp(),
      })

      setPlatformSelections(prev => ({
        ...prev,
        [platformId]: { issueType: FALLBACK_ISSUE, description: '', link: '' },
      }))
      setTicketSuccess(`${platformLabel} ticket created successfully.`)
      await load()
    } catch (err: any) {
      console.error('Create ticket failed', err)
      setTicketError(err?.message ?? String(err))
    } finally {
      setSubmittingPlatform(null)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-6 sm:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <header className="flex flex-col gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{t('tickets.title')}</h2>
            <p className="text-sm text-slate-500 sm:text-base">
              {t('tickets.subtitle')}
            </p>
          </header>
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="w-full md:w-auto border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
          >
            {t('tickets.home')}
          </Button>
        </div>

        {user?.role === 'admin' && (
          <section className="rounded-3xl border border-amber-100 bg-white px-6 py-6 shadow-sm sm:px-8">
            <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">{t('tickets.adminDashboard.title')}</h3>
            <p className="mt-1 text-sm text-slate-500">{t('tickets.adminDashboard.subtitle')}</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{t('tickets.adminDashboard.topClients')}</h4>
                  {allClientStats.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setShowAllClients(prev => !prev)}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                    >
                      {showAllClients ? t('tickets.adminDashboard.showTop5') : t('tickets.adminDashboard.viewAll')}
                    </button>
                  )}
                </div>
                <ul className="mt-3 space-y-2">
                  {(showAllClients ? allClientStats : clientStats).length > 0 ? (
                    (showAllClients ? allClientStats : clientStats).map(entry => (
                      <li
                        key={entry.uid}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
                      >
                        <div>
                          <div className="font-semibold text-slate-900">{entry.displayName || t('tickets.unknownClient')}</div>
                          <div className="text-xs text-slate-500">{entry.email || entry.uid}</div>
                        </div>
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                          {entry.ticketCount} {t('tickets.stats.ticketsSuffix')}
                        </span>
                      </li>
                    ))
                  ) : (
                    <li className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
                      {t('tickets.noActivity')}
                    </li>
                  )}
                </ul>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{t('tickets.adminDashboard.topAgentsClosed')}</h4>
                  {allAgentStats.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setShowAllAgents(prev => !prev)}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                    >
                      {showAllAgents ? t('tickets.adminDashboard.showTop5') : t('tickets.adminDashboard.viewAll')}
                    </button>
                  )}
                </div>
                <ul className="mt-3 space-y-2">
                  {(showAllAgents ? allAgentStats : agentStats).length > 0 ? (
                    (showAllAgents ? allAgentStats : agentStats).map(entry => (
                      <li
                        key={entry.uid}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
                      >
                        <div>
                          <div className="font-semibold text-slate-900">{entry.displayName || t('tickets.unknownAgent')}</div>
                          <div className="text-xs text-slate-500">{entry.email || entry.uid}</div>
                        </div>
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {entry.closedCount} {t('tickets.stats.closedSuffix')}
                        </span>
                      </li>
                    ))
                  ) : (
                    <li className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
                      {t('tickets.noClosed')}
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </section>
        )}

        {authError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <strong className="font-semibold">Auth Error:</strong> {authError}
          </div>
        )}

        {ticketError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <strong className="font-semibold">Ticket Error:</strong> {ticketError}
          </div>
        )}

        {ticketSuccess && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {ticketSuccess}
          </div>
        )}

        {canCreateTickets && (
          <section className="rounded-3xl border border-yellow-100 bg-white px-6 py-8 shadow-md sm:px-8">
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{t('tickets.marketplace.title')}</h3>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                {t('tickets.marketplace.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PLATFORM_CONFIG.map(platform => {
                const selection = platformSelections[platform.id]

                return (
                  <form
                    key={platform.id}
                    onSubmit={e => {
                      e.preventDefault()
                      createTicket(platform.id)
                    }}
                    className={`relative flex flex-col gap-4 rounded-3xl border ${platform.accent} bg-gradient-to-b from-white to-slate-50 p-6 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg`}
                  >
                    <div className="flex flex-col items-center gap-3 text-center">
                      <div
                        className={`flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br ${platform.gradient} shadow-xl`}
                      >
                        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/80 shadow-inner overflow-hidden">
                          <img src={platform.logoSrc} alt={`${platform.label} logo`} className="h-full w-full object-contain" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-slate-900">{platform.label}</h4>
                        <p className="text-xs text-slate-500">{t('tickets.platform.supportTag')}</p>
                      </div>
                    </div>

                    <label className="text-sm font-medium text-slate-800">
                      {t('tickets.form.issueType')}
                      <select
                        value={selection?.issueType ?? ISSUE_TYPES[0].value}
                        onChange={event => handleSelectionChange(platform.id, 'issueType', event.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                      >
                        {ISSUE_TYPES.map(it => (
                          <option key={it.value} value={it.value}>
                            {it.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="text-sm font-medium text-slate-800">
                      {t('tickets.form.extraDetails')}
                      <textarea
                        value={selection?.description ?? ''}
                        onChange={event => handleSelectionChange(platform.id, 'description', event.target.value)}
                        placeholder={t('tickets.form.placeholder')}
                        rows={4}
                        className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                      />
                    </label>

                    <label className="text-sm font-medium text-slate-800">
                      {t('tickets.form.linkLabel')}
                      <input
                        type="url"
                        value={selection?.link ?? ''}
                        onChange={event => handleSelectionChange(platform.id, 'link', event.target.value)}
                        placeholder={t('tickets.form.linkPlaceholder')}
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={submittingPlatform === platform.id}
                      className="mt-auto rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow transition-colors hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-amber-400"
                    >
                      {submittingPlatform === platform.id ? t('tickets.form.submitting') : t('tickets.form.create')}
                    </button>
                  </form>
                )
              })}
            </div>
          </section>
        )}

        <section className="rounded-3xl border border-slate-100 bg-white px-6 py-6 shadow-sm sm:px-8">
          <header className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">{t('tickets.list.title')}</h3>
              <p className="text-sm text-slate-500">{t('tickets.list.subtitle')}</p>
            </div>
            {!user && <span className="text-xs text-slate-400">{t('tickets.list.signInToView')}</span>}
          </header>

          <ul className="flex flex-col gap-3">
            {tickets.map(ticket => {
              const platformMeta = PLATFORM_CONFIG.find(p => p.label === ticket.platform)
              const issueFromValue =
                ticket.issueType && (ISSUE_LABEL_MAP as Record<string, string>)[ticket.issueType]
                  ? ISSUE_LABEL_MAP[ticket.issueType as IssueValue]
                  : undefined
              const issueBadgeLabel = issueFromValue ?? getIssueLabel(ticket.issueType ?? ticket.issueLabel)
              const showIssueBadge =
                Boolean((ticket.issueType || ticket.issueLabel) && issueBadgeLabel && issueBadgeLabel !== '—')
              return (
                <li key={ticket.id} className="rounded-2xl border border-slate-100 bg-white/80 p-4 shadow-sm transition hover:border-amber-200 hover:shadow-md">
                  <Link to={`/tickets/${ticket.id}`} className="flex items-start gap-4">
                    <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 overflow-hidden">
                      {platformMeta ? (
                        <img src={platformMeta.logoSrc} alt={`${platformMeta.label} logo`} className="h-full w-full object-contain" />
                      ) : (
                        <span className="text-lg font-semibold text-slate-700">{ticket.platform?.charAt(0).toUpperCase() ?? ticket.title.charAt(0)}</span>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-lg font-semibold text-slate-900">{ticket.title}</span>
                      <span className="text-sm text-slate-500">
                        <span className="font-semibold text-slate-700">{t('tickets.status')}:</span> {ticket.status}
                        {showIssueBadge && (
                          <span className="ml-2 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                            {issueBadgeLabel}
                          </span>
                        )}
                        {ticket.platform && (
                          <span className="ml-2 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">{ticket.platform}</span>
                        )}
                      </span>
                    </div>
                  </Link>
                  {(user?.role === 'admin' || user?.role === 'agent') && (
                    <div className="mt-2 text-xs text-slate-500">
                      {t('tickets.userLabel')}: {creatorInfo[ticket.creatorUid]?.displayName || t('tickets.unknown')}
                      {creatorInfo[ticket.creatorUid]?.email ? ` <${creatorInfo[ticket.creatorUid]?.email}>` : ''}
                    </div>
                  )}
                </li>
              )
            })}
            {tickets.length === 0 && (
              <li className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-6 text-center text-sm text-slate-500">
                {user ? t('tickets.list.emptyClient') : t('tickets.list.emptyAnon')}
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default Tickets
