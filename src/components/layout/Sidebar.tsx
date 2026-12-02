import React from 'react';
import {
  LayoutDashboard,
  BookUser,
  X,
  Anchor,
  PanelLeftClose,
  PanelLeftOpen,
  Users,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SidebarProps {
  activeNav: string;
  setActiveNav: (nav: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  canEdit: boolean;
  isAdmin: boolean;
  onOpenKelolaEditor: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  setActiveNav,
  sidebarOpen,
  setSidebarOpen,
  collapsed,
  setCollapsed,
  canEdit,
  isAdmin,
  onOpenKelolaEditor,
}) => {
  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard Taruna',
      icon: LayoutDashboard,
    },
    {
      id: 'buku-induk',
      label: 'Buku Induk Taruna',
      icon: BookUser,
    },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/50 z-40 lg:hidden backdrop-blur-xs"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Material You Navigation Drawer / Rail */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)] flex flex-col border-r border-[var(--md-sys-color-outline-variant)]/70 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0 rounded-r-[28px] lg:rounded-none' : '-translate-x-full'
        } w-68 ${collapsed ? 'lg:w-[84px]' : 'lg:w-68'}`}
      >
        {/* Brand Lockup */}
        <div
          className={`flex items-center min-h-[72px] ${
            collapsed ? 'lg:justify-center lg:px-2 px-5 justify-between' : 'justify-between px-5 py-4'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center shrink-0">
              <Anchor className="w-5 h-5" />
            </div>
            <div className={collapsed ? 'lg:hidden' : 'min-w-0'}>
              <span className="font-bold text-[var(--md-sys-color-on-surface)] text-xs tracking-tight block leading-tight truncate">
                SMK MARITIM NUSANTARA
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] rounded-full transition-colors"
            aria-label="Tutup Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Material You Pill Active Indicator Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setSidebarOpen(false);
                }}
                title={collapsed ? item.label : undefined}
                aria-label={item.label}
                className={`w-full min-h-[48px] flex items-center rounded-full text-sm transition-colors ${
                  collapsed ? 'lg:justify-center lg:px-0 px-4 gap-3' : 'px-4 gap-3.5'
                } ${
                  isActive
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] font-semibold'
                    : 'text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)] font-medium'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className={`truncate ${collapsed ? 'lg:hidden' : ''}`}>{item.label}</span>
              </button>
            );
          })}

          {canEdit && isAdmin && (
            <div className="pt-2 mt-2 border-t border-[var(--md-sys-color-outline-variant)]/50">
              <button
                type="button"
                onClick={() => {
                  onOpenKelolaEditor();
                  setSidebarOpen(false);
                }}
                title={collapsed ? 'Kelola Editor' : 'Kelola Daftar Editor'}
                aria-label="Kelola Editor"
                className={`w-full min-h-[48px] flex items-center rounded-full text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)] transition-colors ${
                  collapsed ? 'lg:justify-center lg:px-0 px-4 gap-3' : 'px-4 gap-3.5'
                }`}
              >
                <Users className="w-5 h-5 shrink-0 text-[var(--md-sys-color-primary)]" />
                <span className={`truncate ${collapsed ? 'lg:hidden' : ''}`}>Kelola Editor</span>
              </button>
            </div>
          )}
        </nav>

        {/* Collapse Toggle */}
        <div className="hidden lg:block p-3">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Perluas Sidebar' : 'Lipat Sidebar'}
            aria-label={collapsed ? 'Perluas Sidebar' : 'Lipat Sidebar'}
            className={`w-full min-h-[44px] flex items-center rounded-full text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)] transition-colors ${
              collapsed ? 'justify-center px-0' : 'justify-between px-4'
            }`}
          >
            {!collapsed && <span>Lipat Menu</span>}
            {collapsed ? (
              <PanelLeftOpen className="w-5 h-5" />
            ) : (
              <PanelLeftClose className="w-5 h-5" />
            )}
          </button>
        </div>
      </aside>
    </>
  );
};
