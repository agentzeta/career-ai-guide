
import { Calendar, Home, FileText, Users, Briefcase, MessageSquare, BookOpen, Brain, User, Settings, PenTool, Video, Target, GraduationCap, Star, Newspaper, Archive, Shield } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useNavigate } from "react-router-dom"
import { SidebarUserSection } from "./sidebar/SidebarUserSection"
import SidebarNewsFeed from "./sidebar/SidebarNewsFeed"
import { SidebarNewsletter } from "./sidebar/SidebarNewsletter"
import { useState } from "react"

const items = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
    isActive: true,
  },
  {
    title: "Skill Assessment",
    url: "/skill-assessment",
    icon: Brain,
  },
  {
    title: "Learning Path",
    url: "/learning-path",
    icon: Target,
  },
  {
    title: "Career Tools",
    url: "#",
    icon: PenTool,
    items: [
      {
        title: "Resume Builder",
        url: "/resume-builder",
      },
      {
        title: "Interview Practice",
        url: "/interview-practice",
      },
    ],
  },
  {
    title: "Learning Resources",
    url: "/learning-resources",
    icon: GraduationCap,
  },
  {
    title: "Internships",
    url: "/internships",
    icon: Star,
  },
  {
    title: "Browse Jobs & Apply",
    url: "/jobs-browser",
    icon: Briefcase,
  },
  {
    title: "Career Notebook",
    url: "/career-notebook",
    icon: Calendar,
  },
  {
    title: "Community",
    url: "/community",
    icon: MessageSquare,
  },
]

const contentItems = [
  {
    title: "Blog",
    url: "/blog",
    icon: Newspaper,
  },
  {
    title: "Resource Library", 
    url: "/resources",
    icon: Archive,
  },
]

const adminItems = [
  {
    title: "Admin Dashboard",
    url: "/admin",
    icon: Shield,
  },
]

export function AppSidebar() {
  const navigate = useNavigate()
  const [isAdminMode, setIsAdminMode] = useState(false) // This should be connected to actual admin state

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild onClick={() => navigate(item.url)}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                  {item.items?.length ? (
                    <SidebarMenuSub>
                      {item.items.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild onClick={() => navigate(subItem.url)}>
                            <a href={subItem.url}>
                              <span>{subItem.title}</span>
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Content & Resources</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {contentItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild onClick={() => navigate(item.url)}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Only show admin section if user is admin */}
        {isAdminMode && (
          <SidebarGroup>
            <SidebarGroupLabel>Administration</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild onClick={() => navigate(item.url)}>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarNewsFeed />
        <SidebarNewsletter />
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarUserSection />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild onClick={() => navigate("/settings")}>
              <a href="/settings">
                <Settings />
                <span>Settings</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
