import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { InductionSidebar } from "@/components/InductionSidebar";
import { Menu } from "lucide-react";
import { PDFGenerator } from "@/components/PDFGenerator";

export function InductionLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <InductionSidebar />
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 md:px-6 no-print sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="md:hidden">
                <Menu className="h-5 w-5" />
              </SidebarTrigger>
              <div className="hidden md:block">
                <h1 className="font-display text-lg font-semibold text-foreground">
                  LuxeHire Induction Kit
                </h1>
              </div>
            </div>
            <PDFGenerator />
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            <div className="max-w-4xl mx-auto p-6 md:p-10 animate-fade-in">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
