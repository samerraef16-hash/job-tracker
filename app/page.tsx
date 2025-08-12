"use client"

import { HashRouter, Routes, Route, NavLink, Navigate } from "react-router-dom"
import { Briefcase, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { JobProvider } from "@/app/routes/context/job-context"
import Dashboard from "@/app/routes/dashboard"
import AddJob from "@/app/routes/add-job"
import JobDetails from "@/app/routes/job-details"
import Analytics from "@/app/routes/analytics"
import Profile from "@/app/routes/profile"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

export default function Page() {
  return (
    <div className="min-h-[100dvh] bg-background">
      <HashRouter>
        <JobProvider>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <Header />
              <main className="container mx-auto px-4 py-4 md:py-8">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/add" element={<AddJob />} />
                  <Route path="/jobs/:id" element={<JobDetails />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </SidebarInset>
          </SidebarProvider>
        </JobProvider>
      </HashRouter>
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-14 items-center gap-3 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-1 hidden h-4 sm:block" />
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5" />
          <span className="font-semibold">Job Tracker</span>
        </div>
        <nav className="ml-auto flex items-center gap-2">
          <NavLink
            to="/add"
            className={({ isActive }) =>
              [
                "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                isActive ? "bg-muted font-medium" : "hover:bg-muted",
              ].join(" ")
            }
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Job</span>
          </NavLink>
          <NavLink to="/add">
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New</span>
            </Button>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

function NotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-lg border p-6 text-center">
      <h2 className="text-xl font-semibold">Page not found</h2>
      <p className="mt-2 text-muted-foreground">The page you are looking for does not exist.</p>
      <div className="mt-4">
        <NavLink to="/dashboard">
          <Button>Back to Dashboard</Button>
        </NavLink>
      </div>
    </div>
  )
}
