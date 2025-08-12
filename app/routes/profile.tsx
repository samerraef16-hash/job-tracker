"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Profile() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Info</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Your name" defaultValue="Your Name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" defaultValue="you@example.com" />
          </div>
          <div className="flex gap-2">
            <Button type="button">Save</Button>
            <Button type="button" variant="ghost">
              Cancel
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">This is a frontend-only demo. Profile data isn't persisted.</p>
        </CardContent>
      </Card>
    </div>
  )
}
