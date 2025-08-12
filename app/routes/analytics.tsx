"use client"

import { useMemo } from "react"
import { useJobs, type JobStatus } from "@/app/routes/context/job-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function Analytics() {
  const { jobs } = useJobs()

  const byStatus = useMemo(() => {
    const base: Record<JobStatus, number> = { Applied: 0, Interviewing: 0, Offer: 0, Rejected: 0 }
    for (const j of jobs) base[j.status]++
    return base
  }, [jobs])

  const total = jobs.length || 1 // avoid div by 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <Link to="/add">
          <Button>Add Job</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total" value={jobs.length} />
        <StatCard label="Applied" value={byStatus.Applied} />
        <StatCard label="Interviewing" value={byStatus.Interviewing} />
        <StatCard label="Offers" value={byStatus.Offer} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Status Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Bar label="Applied" count={byStatus.Applied} total={total} color="bg-slate-500" />
            <Bar label="Interviewing" count={byStatus.Interviewing} total={total} color="bg-amber-500" />
            <Bar label="Offer" count={byStatus.Offer} total={total} color="bg-emerald-500" />
            <Bar label="Rejected" count={byStatus.Rejected} total={total} color="bg-rose-500" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold tabular-nums">{value}</div>
      </CardContent>
    </Card>
  )
}

function Bar({ label, count, total, color }: { label: string; count: number; total: number; color: string }) {
  const pct = Math.round((count / total) * 100)
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="tabular-nums">
          {count} ({pct}%)
        </span>
      </div>
      <div className="h-2 w-full rounded bg-muted">
        <div className={`h-2 rounded ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
