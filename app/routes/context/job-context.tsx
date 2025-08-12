"use client"

import type React from "react"

import { createContext, useContext, useEffect, useMemo, useReducer } from "react"

export type JobStatus = "Applied" | "Interviewing" | "Offer" | "Rejected"

export type Job = {
  id: string
  company: string
  title: string
  status: JobStatus
  date: string // ISO yyyy-mm-dd
  notes: string
  createdAt: string
  updatedAt: string
}

type State = {
  jobs: Job[]
}

type Action =
  | { type: "ADD"; payload: Job }
  | { type: "UPDATE"; payload: Job }
  | { type: "DELETE"; payload: { id: string } }
  | { type: "SET_ALL"; payload: Job[] }

const STORAGE_KEY = "job-tracker:jobs"

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD":
      return { jobs: [action.payload, ...state.jobs] }
    case "UPDATE":
      return {
        jobs: state.jobs.map((j) => (j.id === action.payload.id ? action.payload : j)),
      }
    case "DELETE":
      return { jobs: state.jobs.filter((j) => j.id !== action.payload.id) }
    case "SET_ALL":
      return { jobs: action.payload }
    default:
      return state
  }
}

type Ctx = {
  jobs: Job[]
  addJob: (data: Omit<Job, "id" | "createdAt" | "updatedAt">) => Job
  updateJob: (id: string, data: Partial<Omit<Job, "id" | "createdAt" | "updatedAt">>) => Job | null
  deleteJob: (id: string) => void
  getJob: (id: string) => Job | undefined
}

const JobContext = createContext<Ctx | null>(null)

export function JobProvider({ children }: { children?: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { jobs: [] })

  // Load from localStorage (with seed data on first run)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: Job[] = JSON.parse(raw)
        dispatch({ type: "SET_ALL", payload: parsed })
      } else {
        const seed = getSeedJobs()
        dispatch({ type: "SET_ALL", payload: seed })
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
      }
    } catch {
      // ignore parsing errors
    }
  }, [])

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.jobs))
    } catch {
      // ignore quota errors
    }
  }, [state.jobs])

  const value = useMemo<Ctx>(() => {
    const addJob: Ctx["addJob"] = (data) => {
      const now = new Date().toISOString()
      const job: Job = {
        id: generateId(),
        createdAt: now,
        updatedAt: now,
        ...data,
      }
      dispatch({ type: "ADD", payload: job })
      return job
    }

    const updateJob: Ctx["updateJob"] = (id, data) => {
      const found = state.jobs.find((j) => j.id === id)
      if (!found) return null
      const updated: Job = {
        ...found,
        ...data,
        updatedAt: new Date().toISOString(),
      }
      dispatch({ type: "UPDATE", payload: updated })
      return updated
    }

    const deleteJob: Ctx["deleteJob"] = (id) => {
      dispatch({ type: "DELETE", payload: { id } })
    }

    const getJob: Ctx["getJob"] = (id) => state.jobs.find((j) => j.id === id)

    return {
      jobs: state.jobs,
      addJob,
      updateJob,
      deleteJob,
      getJob,
    }
  }, [state.jobs])

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>
}

export function useJobs() {
  const ctx = useContext(JobContext)
  if (!ctx) throw new Error("useJobs must be used within JobProvider")
  return ctx
}

function generateId() {
  try {
    return crypto.randomUUID()
  } catch {
    return "id_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  }
}

function getSeedJobs(): Job[] {
  const today = new Date()
  const iso = (d: Date) => d.toISOString().slice(0, 10)
  return [
    {
      id: generateId(),
      company: "Acme Corp",
      title: "Frontend Engineer",
      status: "Applied",
      date: iso(today),
      notes: "Applied via company careers page. Referred by Sam.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: generateId(),
      company: "Globex",
      title: "Full Stack Developer",
      status: "Interviewing",
      date: iso(new Date(today.getTime() - 7 * 24 * 3600 * 1000)),
      notes: "Phone screen completed. Onsite scheduled next week.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]
}
