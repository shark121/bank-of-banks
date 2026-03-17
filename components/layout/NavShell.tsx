'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Upload, Settings, Menu, X, Pill, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/batches/new', label: 'Upload Batch', icon: Upload },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function NavShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full z-50 flex flex-col bg-white border-r border-black/[0.06] transition-all duration-300',
          'shadow-[1px_0_0_rgba(0,0,0,0.04)]',
          collapsed ? 'w-16' : 'w-60',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className={cn('flex items-center h-16 px-4 border-b border-black/[0.05]', collapsed ? 'justify-center' : 'gap-3')}>
          <div className="w-8 h-8 rounded-xl bg-[#0071e3] flex items-center justify-center flex-shrink-0">
            <Pill className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <span className="font-semibold text-zinc-900 tracking-tight">{APP_NAME}</span>
          )}
        </div>

        {/* Nav links */}
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
                isActive(href)
                  ? 'bg-[#0071e3]/[0.08] text-[#0071e3]'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              )}
            >
              <Icon className={cn('w-4 h-4 flex-shrink-0', isActive(href) ? 'text-[#0071e3]' : 'text-zinc-400 group-hover:text-zinc-600')} />
              {!collapsed && <span>{label}</span>}
            </Link>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="p-3 border-t border-black/[0.05]">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              'hidden lg:flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-all',
              collapsed ? 'justify-center' : ''
            )}
          >
            <ChevronRight className={cn('w-3.5 h-3.5 transition-transform', collapsed ? '' : 'rotate-180')} />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className={cn('flex-1 flex flex-col transition-all duration-300', collapsed ? 'lg:ml-16' : 'lg:ml-60')}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-xl border-b border-black/[0.05] flex items-center px-6 gap-4">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-zinc-100 text-zinc-600"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-zinc-900 leading-none">Sunrise Community Pharmacy</p>
              <p className="text-xs text-zinc-400 mt-0.5">Texas · 3 locations</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#0071e3]/10 flex items-center justify-center">
              <span className="text-xs font-semibold text-[#0071e3]">SC</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
