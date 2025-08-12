"use client"

import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useJobs, type JobStatus } from "@/app/routes/context/job-context"
import JobForm, { type JobFormData } from "@/app/routes/ui/job-form"

export default function AddJob() {
  const { addJob } = useJobs()
  const navigate = useNavigate()

  const handleSubmit = (data: JobFormData) => {
    const created = addJob({
      company: data.company,
      title: data.title,
      status: data.status as JobStatus,
      date: data.date,
      notes: data.notes || "",
    })
    // Go to details page for the created job
    navigate(`/jobs/${created.id}`)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Add Job Application</CardTitle>
        </CardHeader>
        <CardContent>
          <JobForm onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  )
}
