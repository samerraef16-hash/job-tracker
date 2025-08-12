"use client"

import { useMemo, useState } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import { Building2, Calendar, ChevronLeft, Edit, StickyNote, Tag, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useJobs } from "@/app/routes/context/job-context"
import StatusBadge from "@/app/routes/ui/status-badge"
import JobForm, { type JobFormData } from "@/app/routes/ui/job-form"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function JobDetails() {
  const { id } = useParams()
  const { getJob, updateJob, deleteJob } = useJobs()
  const navigate = useNavigate()
  const job = useMemo(() => (id ? getJob(id) : undefined), [id, getJob])
  const [editing, setEditing] = useState(false)

  if (!job) {
    return (
      <div className="mx-auto max-w-2xl rounded-lg border p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Job not found</h2>
          <Link to="/dashboard">
            <Button variant="ghost" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>
        <p className="mt-2 text-muted-foreground">The requested job does not exist or was removed.</p>
      </div>
    )
  }

  const handleUpdate = (data: JobFormData) => {
    updateJob(job.id, {
      company: data.company,
      title: data.title,
      status: data.status,
      date: data.date,
      notes: data.notes || "",
    })
    setEditing(false)
  }

  const handleDelete = () => {
    deleteJob(job.id)
    navigate("/dashboard")
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to="/dashboard">
          <Button variant="ghost" className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          {!editing && (
            <Button variant="outline" className="gap-2 bg-transparent" onClick={() => setEditing(true)}>
              <Edit className="h-4 w-4" />
              Edit
            </Button>
          )}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="gap-2">
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete application?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete this job application.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <Card>
        <CardHeader className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-xl">{job.title}</CardTitle>
            <StatusBadge status={job.status} />
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              <span>{job.company}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Applied on {formatDate(job.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4" />
              <span>{job.status}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {editing ? (
            <JobForm
              initial={{
                company: job.company,
                title: job.title,
                status: job.status,
                date: job.date,
                notes: job.notes,
              }}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(false)}
              submitLabel="Save Changes"
            />
          ) : (
            <>
              <section>
                <h3 className="mb-2 text-sm font-medium text-muted-foreground">Notes</h3>
                <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
                  <StickyNote className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <p className="whitespace-pre-wrap text-sm">{job.notes ? job.notes : "No notes yet."}</p>
                </div>
              </section>
              <section className="grid gap-2 text-sm text-muted-foreground">
                <div>Created: {formatDateTime(job.createdAt)}</div>
                <div>Updated: {formatDateTime(job.updatedAt)}</div>
              </section>
            </>
          )}
        </CardContent>
      </Card>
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

function formatDateTime(iso: string) {
  try {
    const date = new Date(iso)
    return date.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  } catch {
    return iso
  }
}
