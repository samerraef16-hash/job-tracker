"use client"

import { useId, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { JobStatus } from "@/app/routes/context/job-context"

const schema = z.object({
  company: z.string().min(1, "Company is required"),
  title: z.string().min(1, "Job title is required"),
  status: z.enum(["Applied", "Interviewing", "Offer", "Rejected"]),
  date: z.string().min(1, "Application date is required"),
  notes: z.string().optional(),
})

export type JobFormData = z.infer<typeof schema>

export default function JobForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  initial?: Partial<JobFormData>
  onSubmit: (data: JobFormData) => void
  onCancel?: () => void
  submitLabel?: string
}) {
  const id = useId()
  const [selectOpen, setSelectOpen] = useState(false)
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<JobFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      company: initial?.company ?? "",
      title: initial?.title ?? "",
      status: (initial?.status as JobStatus) ?? "Applied",
      date: initial?.date ?? new Date().toISOString().slice(0, 10),
      notes: initial?.notes ?? "",
    },
  })

  const selectedStatus = watch("status")

  return (
    <form
      onSubmit={handleSubmit((data) => onSubmit(data))}
      className="grid gap-4"
      aria-describedby={errors ? `${id}-form-errors` : undefined}
    >
      <div className="grid gap-2">
        <Label htmlFor={`${id}-company`}>Company</Label>
        <Input id={`${id}-company`} placeholder="Company Inc." {...register("company")} />
        {errors.company && <p className="text-sm text-destructive">{errors.company.message}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-title`}>Job Title</Label>
        <Input id={`${id}-title`} placeholder="e.g. Frontend Engineer" {...register("title")} />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label>Status</Label>
          <Select
            open={selectOpen}
            onOpenChange={setSelectOpen}
            value={selectedStatus}
            onValueChange={(v) => setValue("status", v as JobStatus, { shouldValidate: true })}
          >
            <SelectTrigger aria-label="Select status">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Applied">Applied</SelectItem>
              <SelectItem value="Interviewing">Interviewing</SelectItem>
              <SelectItem value="Offer">Offer</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          {errors.status && <p className="text-sm text-destructive">{errors.status.message}</p>}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-date`}>Application Date</Label>
          <Input id={`${id}-date`} type="date" {...register("date")} />
          {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-notes`}>Notes</Label>
        <Textarea
          id={`${id}-notes`}
          placeholder="Add any details, interview steps, contacts, etc."
          rows={5}
          {...register("notes")}
        />
      </div>
      <div className="flex items-center gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel || "Save"}
        </Button>
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  )
}
