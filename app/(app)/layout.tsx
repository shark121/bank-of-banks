import NavShell from '@/components/layout/NavShell';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <NavShell>{children}</NavShell>;
}
