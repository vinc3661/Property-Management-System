
import { useState } from "react";

import type { Property } from "../../types/Property";
import type { Tenant } from "../../types/Tenant";
import type { Payment } from "../../types/Payment";
import type { PropertyTenantImport } from "../../types/propertyTenantImport";

import { SearchPage } from "../searchPage";
import { PropertyAIAssistant } from "../PropertyAIAssistant";
import { TenantsPage } from "../tenantPage";
import { PropertiesPage } from "../propertiesPage";
import { PaymentsPage } from "../PaymentsPage";
import { CaretakersPage } from "../CaretakersPage";
import { TenantBulkForm } from "../tenantBulkForm";

import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardHeader } from "./DashboardHeader";
import { OverviewCards } from "./OverviewCards";

type LandlordDashboardProps = {
  properties: Property[];
  tenants: Tenant[];
  payments: Payment[];
  role: "landlord" | "caretaker";
  userName: string;
  isLoading: boolean;
  onSignOut: () => void;

  onAddTenant: (
    tenant: Omit<Tenant, "id" | "landlordId">
  ) => Promise<void>;

  onDeleteTenant: (tenantId: string) => Promise<void>;

  onUpdateTenant: (
    id: string,
    updates: Partial<Omit<Tenant, "id">>
  ) => Promise<void>;

  onAddProperty: (
    property: Omit<Property, "id" | "landlordId">
  ) => Promise<void>;

  onDeleteProperty: (propertyId: string) => Promise<void>;

  onUpdateProperty: (
    id: string,
    updates: Partial<Omit<Property, "id">>
  ) => Promise<void>;

  onRecordPayment: (
    paymentData: Omit<Payment, "id" | "landlordId" | "createdAt">
  ) => Promise<void>;

  onUpdatePaymentStatus: (
    paymentId: string,
    status: Payment["status"]
  ) => Promise<void>;

  onImportPropertiesAndTenants: (
    records: PropertyTenantImport[]
  ) => Promise<void>;
};


function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-zinc-800/80 ${className}`}
    />
  );
}


function DashboardSkeleton({
  activePage,
}: {
  activePage: string;
}) {
  if (activePage === "overview") {
    return (
      <div className="space-y-8" aria-label="Loading dashboard">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="space-y-5 rounded-2xl border border-zinc-800 p-6"
            >
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-10 w-20" />
              <Skeleton className="h-4 w-40" />
            </div>
          ))}
        </div>

        <div className="space-y-5 rounded-2xl border border-zinc-800 p-6">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-64 max-w-full" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-800 p-6">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
        </div>
      </div>
    );
  }

  if (activePage === "caretakers") {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="space-y-5 rounded-2xl border border-zinc-800 p-6"
          >
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-32" />
          </div>
        ))}
      </div>
    );
  }

  
  return (
    <div className="space-y-6" aria-label="Loading content">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Skeleton className="h-9 w-40" />
        <Skeleton className="h-10 w-32" />
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-800 p-4 sm:p-6">
        <div className="space-y-5">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="flex items-center gap-4 border-b border-zinc-800 pb-4 last:border-0"
            >
              <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32 max-w-full" />
                <Skeleton className="h-3 w-48 max-w-full" />
              </div>
              <Skeleton className="h-7 w-20 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LandlordDashboard({
  properties,
  tenants,
  payments,
  role,
  userName,
  isLoading,
  onSignOut,
  onAddTenant,
  onDeleteTenant,
  onUpdateTenant,
  onAddProperty,
  onDeleteProperty,
  onUpdateProperty,
  onRecordPayment,
  onUpdatePaymentStatus,
  onImportPropertiesAndTenants,
}: LandlordDashboardProps) {
  const [activePage, setActivePage] = useState("overview");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const pageDetails: Record<
    string,
    { title: string; description: string }
  > = {
    overview: {
      title: "Overview",
      description: "Here's what's happening with your properties.",
    },
    properties: {
      title: "Properties",
      description: "Manage your rental properties.",
    },
    tenants: {
      title: "Tenants",
      description: "Manage your registered tenants.",
    },
    payments: {
      title: "Payments",
      description: "Record and manage tenant rent payments.",
    },
    caretakers: {
      title: "Caretakers",
      description: "Manage your property caretakers.",
    },
    search: {
      title: "Search",
      description: "Find tenants and properties in your workspace.",
    },
  };

  const currentPage = pageDetails[activePage] ?? pageDetails.overview;

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden bg-black">
      <DashboardSidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onSignOut={onSignOut}
        role={role}
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <main
        className="min-w-0 w-full flex-1"
        aria-busy={isLoading}
      >
        <DashboardHeader
          title={currentPage.title}
          description={currentPage.description}
          userName={userName}
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <div className="w-full min-w-0 space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
          {isLoading ? (
            <DashboardSkeleton activePage={activePage} />
          ) : (
            <>
              {activePage === "overview" && (
                <>
                  <OverviewCards
                    properties={properties}
                    tenants={tenants}
                    payments={payments}
                  />

                  <PropertyAIAssistant />
                </>
              )}

              {activePage === "properties" && (
                <PropertiesPage
                  properties={properties}
                  onAddProperty={onAddProperty}
                  onDeleteProperty={onDeleteProperty}
                  onUpdateProperty={onUpdateProperty}
                />
              )}

              {activePage === "tenants" && (
                <div className="min-w-0 space-y-6 sm:space-y-8">
                  <TenantsPage
                    properties={properties}
                    tenants={tenants}
                    onAddTenant={onAddTenant}
                    onDeleteTenant={onDeleteTenant}
                    onUpdateTenant={onUpdateTenant}
                  />

                  <TenantBulkForm
                    onImportPropertiesAndTenants={onImportPropertiesAndTenants}
                  />
                </div>
              )}

              {activePage === "payments" && (
                <PaymentsPage
                  tenants={tenants}
                  payments={payments}
                  properties={properties}
                  onRecordPayment={onRecordPayment}
                  onUpdatePaymentStatus={onUpdatePaymentStatus}
                />
              )}

              {activePage === "search" && (
                <SearchPage
                  properties={properties}
                  tenants={tenants}
                  onOpenTenants={() => setActivePage("tenants")}
                  onOpenProperties={() => setActivePage("properties")}
                />
              )}

              {activePage === "caretakers" && role === "landlord" && (
                <CaretakersPage />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
