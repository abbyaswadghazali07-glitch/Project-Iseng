import Sidebar from "@/components/Sidebar";

type DashboardLayoutProps = {
  children: React.ReactNode;
  active: string;
};

export default function DashboardLayout({
  children,
  active,
}: DashboardLayoutProps) {
  return (
    <main className="flex min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">

      <Sidebar active={active} />

      <div className="flex-1 p-10">
        {children}
      </div>

    </main>
  );
}