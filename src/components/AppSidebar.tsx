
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
  SidebarHeader,
} from "@/components/ui/sidebar"
import { useNavigate, useLocation } from "react-router-dom"
import { SidebarUserSection } from "./sidebar/SidebarUserSection"
import SidebarNewsFeed from "./sidebar/SidebarNewsFeed"
import { SidebarNewsletter } from "./sidebar/SidebarNewsletter"
import YourTalentLogo from "./common/YourTalentLogo"
import { useState } from "react"

const items = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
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
      {
        title: "Career Tools Hub",
        url: "/career-tools",
      },
      {
        title: "Your Talent Page",
        url: "/your-talent",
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
    title: "My Career Notebook",
    url: "/career-notebook",
    icon: Calendar,
  },
  {
    title: "Community",
    url: "/community",
    icon: MessageSquare,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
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
    url: "/resource-library",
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
  const location = useLocation()
  const [isAdminMode, setIsAdminMode] = useState(true)

  const isActive = (url: string) => {
    if (url === "/dashboard" && (location.pathname === "/dashboard" || location.pathname === "/")) {
      return true;
    }
    return location.pathname === url || location.pathname.startsWith(url + "/");
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4 border-b border-gray-200">
        <YourTalentLogo variant="compact" size="md" />
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} onClick={() => navigate(item.url)}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                  {item.items?.length ? (
                    <SidebarMenuSub>
                      {item.items.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild isActive={isActive(subItem.url)} onClick={() => navigate(subItem.url)}>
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
                  <SidebarMenuButton asChild isActive={isActive(item.url)} onClick={() => navigate(item.url)}>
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

        {isAdminMode && (
          <SidebarGroup>
            <SidebarGroupLabel>Administration</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)} onClick={() => navigate(item.url)}>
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
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
