"use client"

import { useMemo } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { BarChart3, LayoutGrid, User2 } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

export function AppSidebar() {
  const location = useLocation()

  const items = useMemo(
    () => [
      { title: "Dashboard", url: "/dashboard", icon: LayoutGrid },
      { title: "Analytics", url: "/analytics", icon: BarChart3 },
      { title: "Profile", url: "/profile", icon: User2 },
    ],
    [],
  )

  const isActive = (url: string) => {
    // Mark active if exact match or a sub-route
    return location.pathname === url || location.pathname.startsWith(url + "/")
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
