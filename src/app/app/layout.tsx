import { AppShell, AvartanProvider } from "@/components/avartan-dashboard";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AvartanProvider>
      <AppShell>{children}</AppShell>
    </AvartanProvider>
  );
}
