import { useAuth } from "@/hooks/useAuth";
import { useGetCallerUserProfile } from "@/hooks/useBackend";
import { type ReactNode, useState } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { data: profile } = useGetCallerUserProfile();

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        profile={isAuthenticated ? profile : null}
      />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 md:overflow-hidden">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          profile={isAuthenticated ? profile : null}
        />

        <main
          className="flex-1 overflow-y-auto bg-background"
          data-ocid="layout.main_content"
        >
          <ErrorBoundary>{children}</ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
