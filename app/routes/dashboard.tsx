"use client"

import { Link } from "react-router-dom"
import { useMemo, useState } from "react"
import { Building2, Calendar, Filter, Search } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { useJobs, type Job, type JobStatus } from "@/app/routes/context/job-context"
import StatusBadge from "@/app/routes/ui/status-badge"

export default function Dashboard() {
  const { jobs } = useJobs()
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<JobStatus | "All">("All")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return jobs
      .filter((j) => (status === "All" ? true : j.status === status))
      .filter((j) => {
        if (!q) return true
        return (
          j.company.toLowerCase().includes(q) || j.title.toLowerCase().includes(q) || j.notes.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [jobs, query, status])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-2">
          <Link to="/add">
            <Button>Add Job</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex items-center gap-2 rounded-lg border bg-background p-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company, title, or notes"
            className="h-9 border-0 shadow-none focus-visible:ring-0"
            aria-label="Search applications"
          />
        </div>
        <div className="flex items-center gap-2 rounded-lg border bg-background p-2 sm:max-w-xs">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={status} onValueChange={(v) => setStatus(v as JobStatus | "All")}>
            <SelectTrigger className="h-9 border-0 shadow-none focus:ring-0 focus:ring-offset-0">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Statuses</SelectItem>
              <SelectItem value="Applied">Applied</SelectItem>
              <SelectItem value="Interviewing">Interviewing</SelectItem>
              <SelectItem value="Offer">Offer</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}

function JobCard({ job }: { job: Job }) {
  return (
    <Link
      to={`/jobs/${job.id}`}
      className="group block rounded-lg border transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="border-0 shadow-none">
        <CardHeader className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base">{job.title}</CardTitle>
            <StatusBadge status={job.status} />
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="h-4 w-4" />
            <span className="truncate">{job.company}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Applied on {formatDate(job.date)}</span>
          </div>
          {job.notes ? <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{job.notes}</p> : null}
        </CardContent>
      </Card>
    </Link>
  )
}

function EmptyState() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-lg border p-8 text-center">
      <div className="rounded-full bg-muted p-3">
        <Building2 className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">No applications yet</h3>
      <p className="mt-2 text-sm text-muted-foreground">Track your job search by adding your first application.</p>
      <Link to="/add" className="mt-4">
        <Button>Add your first job</Button>
      </Link>
    </div>
  )
}

function formatDate(iso: string) {
  try {
    const [y, m, d] = iso.split("-").map(Number)
    const date = new Date(y, (m || 1) - 1, d || 1)
    return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
  } catch {
    return iso
  }
}
