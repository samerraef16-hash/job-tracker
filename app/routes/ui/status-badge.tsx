"use client"

import { Badge } from "@/components/ui/badge"
import type { JobStatus } from "@/app/routes/context/job-context"

export default function StatusBadge({ status = "Applied" as JobStatus }: { status?: JobStatus }) {
  const styles: Record<JobStatus, string> = {
    Applied: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100",
    Interviewing: "bg-amber-100 text-amber-900 dark:bg-amber-800 dark:text-amber-100",
    Offer: "bg-emerald-100 text-emerald-900 dark:bg-emerald-800 dark:text-emerald-100",
    Rejected: "bg-rose-100 text-rose-900 dark:bg-rose-800 dark:text-rose-100",
  }
  return <Badge className={styles[status]}>{status}</Badge>
}
