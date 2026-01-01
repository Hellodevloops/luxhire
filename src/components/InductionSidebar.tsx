import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Home,
  Phone,
  Target,
  IndianRupee,
  MessageSquare,
  Building2,
  CheckSquare,
  ChevronLeft,
  Diamond,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import luxehireLogo from "@/assets/luxehire-logo.png";

const navigationItems = [
  { title: "Welcome to LuxeHire", url: "/", icon: Home },
  { title: "The Luxury Industry", url: "/luxury-industry", icon: Diamond },
  { title: "5-Step Call Process", url: "/call-process", icon: Phone },
  { title: "Job Pitching Mastery", url: "/job-pitching", icon: Target },
  { title: "Salary & Negotiation", url: "/salary-negotiation", icon: IndianRupee },
  { title: "Communication Standards", url: "/communication", icon: MessageSquare },
  { title: "Brand Directory", url: "/brand-directory", icon: Building2 },
  { title: "Recruiter Checklist", url: "/checklist", icon: CheckSquare },
];

export function InductionSidebar() {
  const location = useLocation();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border no-print">
      <SidebarHeader className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <img src={luxehireLogo} alt="LuxeHire" className="h-10 w-auto" />
          </div>
        )}
        <SidebarTrigger className="ml-auto">
          <ChevronLeft className={`h-4 w-4 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} />
        </SidebarTrigger>
      </SidebarHeader>

      <SidebarContent className="pt-4">
        <SidebarMenu>
          {navigationItems.map((item, index) => {
            const isActive = location.pathname === item.url;
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.title}
                >
                  <NavLink
                    to={item.url}
                    className="flex items-center gap-3 px-4 py-3 text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                    activeClassName="bg-sidebar-accent text-sidebar-accent-foreground border-r-2 border-gold"
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs font-medium">
                      {index + 1}
                    </span>
                    <item.icon className="h-4 w-4 shrink-0" />
                    {!isCollapsed && (
                      <span className="text-sm font-medium truncate">{item.title}</span>
                    )}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
