
import { Sidebar } from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="print:hidden">
        <Sidebar />
      </aside>
      <main className="flex-1 ml-64 p-8 print:ml-0 print:p-0">
        <div className="max-w-7xl mx-auto print:max-w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
