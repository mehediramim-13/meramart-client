"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  Boxes,
  ClipboardList,
  Heart,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  PlusCircle,
  Receipt,
  ShoppingCart,
  Store,
  Tag,
  Ticket,
  User,
  UserCog,
  Users,
} from "lucide-react";
import toast from "react-hot-toast";
import Logo from "@/components/ui/Logo";
import Badge from "@/components/ui/Badge";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Drawer from "@/components/ui/Drawer";
import TopProgress from "@/components/layout/TopProgress";
import { useSession, signOut } from "@/lib/auth-client";
import { ROLE_LABELS, ROLES } from "@/lib/constants";
import { getInitials } from "@/lib/format";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/cn";

function getNavForRole(role, cartCount = 0) {
  if (role === ROLES.ADMIN) {
    return [
      { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard, exact: true },
      { href: "/dashboard/admin/managers", label: "Store Managers", icon: UserCog },
      { href: "/dashboard/admin/users", label: "Users", icon: Users },
      { href: "/dashboard/admin/stores", label: "Stores", icon: Store },
      { href: "/dashboard/admin/categories", label: "Categories", icon: Tag },
      { href: "/dashboard/admin/coupons", label: "Coupons", icon: Ticket },
      { href: "/dashboard/admin/transactions", label: "Transactions", icon: Receipt },
      { href: "/dashboard/profile", label: "My Profile", icon: User },
    ];
  }

  if (role === ROLES.MANAGER) {
    return [
      { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard, exact: true },
      { href: "/dashboard/manager/store", label: "My Store", icon: Boxes },
      { href: "/dashboard/manager/add-product", label: "Add Product", icon: PlusCircle },
      { href: "/dashboard/manager/orders", label: "Orders", icon: ClipboardList },
      { href: "/dashboard/profile", label: "My Profile", icon: User },
    ];
  }

  return [
    { href: "/dashboard/customer", label: "Overview", icon: LayoutDashboard, exact: true },
    {
      href: "/dashboard/customer/cart",
      label: "My Cart",
      icon: ShoppingCart,
      badge: cartCount > 0 ? cartCount : null,
    },
    { href: "/dashboard/customer/orders", label: "My Orders", icon: ClipboardList },
    { href: "/dashboard/customer/wishlist", label: "Wishlist", icon: Heart },
    { href: "/dashboard/profile", label: "My Profile", icon: User },
  ];
}

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const { itemCount } = useCart();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = session?.user;
  const role = user?.role || ROLES.CUSTOMER;
  const navItems = getNavForRole(role, itemCount);

  async function handleLogout() {
    try {
      await queryClient.cancelQueries();
      await signOut();
      queryClient.removeQueries();
      toast.success("Signed out");
      router.replace("/");
    } catch {
      toast.error("Could not sign out");
    }
  }

  function renderNavList(isCompact = false, onNavigate) {
    return (
      <nav aria-label="Dashboard navigation" className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.href
            : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={isCompact ? item.label : undefined}
              className={cn(
                "group flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors",
                isCompact && "justify-center px-0",
                active
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted hover:bg-elevated hover:text-foreground"
              )}
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              {!isCompact && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge != null && (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums",
                        active
                          ? "bg-accent text-accent-foreground"
                          : "bg-accent-soft text-accent-text"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <TopProgress />

      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-250 lg:flex",
          collapsed ? "w-20" : "w-68"
        )}
      >
        <div
          className={cn(
            "flex h-18 items-center border-b border-border px-4",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          <Link href="/" className="inline-flex items-center">
            <Logo size="md" iconOnly={collapsed} />
          </Link>
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="inline-flex size-9 items-center justify-center rounded-xl text-muted transition-colors hover:bg-elevated hover:text-foreground"
            >
              <PanelLeftClose className="size-4" />
            </button>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-3">
          {collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              className="mx-auto inline-flex size-10 items-center justify-center rounded-xl text-muted transition-colors hover:bg-elevated hover:text-foreground"
            >
              <PanelLeftOpen className="size-4" />
            </button>
          )}

          {renderNavList(collapsed)}

          <div className="mt-auto space-y-1 border-t border-border pt-3">
            <Link
              href="/"
              title={collapsed ? "Back to Storefront" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-muted transition-colors hover:bg-elevated hover:text-foreground",
                collapsed && "justify-center px-0"
              )}
            >
              <Home className="size-5 shrink-0" aria-hidden="true" />
              {!collapsed && <span>Back to Market</span>}
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              title={collapsed ? "Logout" : undefined}
              className={cn(
                "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-danger transition-colors hover:bg-danger/10",
                collapsed && "justify-center px-0"
              )}
            >
              <LogOut className="size-5 shrink-0" aria-hidden="true" />
              {!collapsed && <span>Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between gap-4 border-b border-border bg-surface/85 px-4 backdrop-blur-lg sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open dashboard menu"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:bg-elevated lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <Link href="/" className="inline-flex lg:hidden">
              <Logo size="md" />
            </Link>
            <div className="hidden items-center gap-2 lg:flex">
              <Badge tone="primary">{ROLE_LABELS[role] || role}</Badge>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            {user && (
              <Link
                href="/dashboard/profile"
                className="flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-background py-1.5 pl-1.5 pr-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50"
              >
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "Profile"}
                    width={32}
                    height={32}
                    unoptimized
                    className="size-8 rounded-full object-cover ring-2 ring-primary/20"
                  />
                ) : (
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {getInitials(user.name)}
                  </span>
                )}
                <span className="hidden max-w-36 truncate sm:inline">
                  {user.name}
                </span>
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        side="left"
        title="Dashboard"
      >
        <div className="flex h-full flex-col gap-5">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            <Badge tone="primary">{ROLE_LABELS[role] || role}</Badge>
          </div>
          {renderNavList(false, () => setMobileOpen(false))}
          <div className="mt-auto space-y-2 border-t border-border pt-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-foreground hover:bg-elevated"
            >
              <Home className="size-5" />
              Back to Market
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-danger hover:bg-danger/10"
            >
              <LogOut className="size-5" />
              Logout
            </button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
