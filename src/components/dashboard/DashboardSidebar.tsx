
import { useState } from "react";

type DashboardSidebarProps = {
  activePage: string;
  onNavigate: (page: string) => void;
  onSignOut: () => void;
  role: "landlord" | "caretaker";
   isMobileOpen: boolean;
  onClose: () => void;

};

const navigationItems = [
  { id: "overview", label: "Overview" },
  { id: "search", label: "Search" },
  { id: "properties", label: "Properties" },
  { id: "tenants", label: "Tenants" },
  { id: "payments", label: "Payments" },
  { id: "caretakers", label: "Caretakers", landlordOnly: true },
];

export function DashboardSidebar({
  activePage,
  onNavigate,
  onSignOut,
  role,
}: DashboardSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const visibleNavigationItems = navigationItems.filter(
    (item) => !item.landlordOnly || role === "landlord"
  );

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileOpen(false);
  };

  const handleSignOut = () => {
    setIsMobileOpen(false);
    onSignOut();
  };

  const renderSidebarContent = (mobile = false) => (
    <>
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">
            Property<span className="text-emerald-500">Hub</span>
          </h1>

          <p className="mt-1 text-xs text-zinc-500">
            Property Management
          </p>
        </div>

        {mobile && (
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="rounded-lg px-3 py-2 text-sm text-zinc-400 hover:bg-zinc-900 hover:text-white"
            aria-label="Close navigation"
          >
            Close
          </button>
        )}
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Workspace
      </p>

      <nav className="flex-1 space-y-2">
        {visibleNavigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNavigate(item.id)}
            className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
              activePage === item.id
                ? "border-l-2 border-emerald-500 bg-zinc-900 text-white"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="border-t border-zinc-800 pt-4">
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-zinc-400 transition hover:bg-zinc-900 hover:text-red-400"
        >
          Sign out
        </button>
      </div>
    </>
  );

  return (
    <>
      
      <button
        type="button"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open navigation"
        aria-expanded={isMobileOpen}
        className="fixed left-4 top-4 z-40 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 lg:hidden"
      >
        <span className="h-0.5 w-5 bg-white" />
        <span className="h-0.5 w-5 bg-white" />
        <span className="h-0.5 w-5 bg-white" />
      </button>

      
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 max-w-[85vw] flex-col border-r border-zinc-800 bg-black px-5 py-6 transition-transform duration-300 lg:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!isMobileOpen}
      >
        {isMobileOpen && renderSidebarContent(true)}
      </aside>

      
      <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-zinc-800 bg-black px-5 py-6 lg:flex">
        {renderSidebarContent()}
      </aside>
    </>
  );
}