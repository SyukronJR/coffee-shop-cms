import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import AdminNav from "../AdminNav";

async function AdminDashboardGuard({ children }: { children: ReactNode }) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#0F2A24] lg:flex">
      <AdminNav adminName={session.name} adminEmail={session.email} />
      <main className="bg-coffee-pattern-cream min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0F2A24] text-sm text-[#DCE6E0]">
          Memverifikasi sesi admin...
        </div>
      }
    >
      <AdminDashboardGuard>{children}</AdminDashboardGuard>
    </Suspense>
  );
}