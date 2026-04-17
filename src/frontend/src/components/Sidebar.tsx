import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  CreditCard,
  GraduationCap,
  Home,
  LayoutDashboard,
  Mic,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import { UserRole } from "../backend.d";
import type { UserProfile } from "../types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles?: Array<"student" | "instructor" | "admin">;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Courses", href: "/courses", icon: BookOpen },
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["student", "instructor", "admin"],
  },
  {
    label: "Instructor",
    href: "/instructor",
    icon: Mic,
    roles: ["instructor", "admin"],
  },
  { label: "Admin", href: "/admin", icon: Shield, roles: ["admin"] },
  { label: "Subscription", href: "/subscription", icon: CreditCard },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile | null | undefined;
}

function getUserRoleLabel(profile: UserProfile | null | undefined): string {
  if (!profile) return "";
  if (profile.role === UserRole.admin) return "Admin";
  if (profile.role === UserRole.instructor) return "Instructor";
  return "Student";
}

function canSeeNavItem(
  item: NavItem,
  profile: UserProfile | null | undefined,
): boolean {
  if (!item.roles) return true;
  if (!profile) return false;
  const roleStr =
    profile.role === UserRole.admin
      ? "admin"
      : profile.role === UserRole.instructor
        ? "instructor"
        : "student";
  return item.roles.includes(roleStr as "student" | "instructor" | "admin");
}

export function Sidebar({ open, onClose, profile }: SidebarProps) {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
          role="presentation"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-card border-r border-border transition-transform duration-300 ease-in-out",
          "md:relative md:translate-x-0 md:z-auto",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        data-ocid="sidebar.panel"
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2" onClick={onClose}>
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              LearnAI
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="md:hidden p-1.5 rounded-md hover:bg-muted transition-colors"
            aria-label="Close sidebar"
            data-ocid="sidebar.close_button"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        {/* AI badge */}
        <div className="mx-4 mt-3 mb-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/10 border border-secondary/20">
          <Sparkles className="h-3.5 w-3.5 text-secondary" />
          <span className="text-xs font-medium text-secondary">
            AI-Powered Learning
          </span>
        </div>

        {/* Nav */}
        <nav
          className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5"
          data-ocid="sidebar.nav"
        >
          {NAV_ITEMS.filter((item) => canSeeNavItem(item, profile)).map(
            (item) => {
              const isActive =
                item.href === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                  data-ocid={`sidebar.nav_item.${item.label.toLowerCase()}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              );
            },
          )}
        </nav>

        {/* User info */}
        {profile && (
          <div className="px-4 py-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-primary">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">
                  {profile.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {getUserRoleLabel(profile)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Branding */}
        <div className="px-4 py-2 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Built with caffeine.ai
            </a>
          </p>
        </div>
      </aside>
    </>
  );
}
