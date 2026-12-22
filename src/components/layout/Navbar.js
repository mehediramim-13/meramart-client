"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "motion/react";
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  ShoppingCart,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Dropdown from "@/components/ui/Dropdown";
import Drawer from "@/components/ui/Drawer";
import { useSession, signOut } from "@/lib/auth-client";
import {
  getRoleDashboardPath,
  ROLE_LABELS,
  ROLES,
} from "@/lib/constants";
import { getInitials } from "@/lib/format";
import { useCart } from "@/hooks/useCart";
import { useMounted } from "@/hooks/useMounted";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const scrolled = useScrolled(18);
  const mounted = useMounted();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: session, isPending } = useSession();
  const user = mounted ? session?.user : null;
  const authLoading = !mounted || isPending;
  const role = user?.role || ROLES.CUSTOMER;
  const dashboardHref = getRoleDashboardPath(role);
  const { itemCount: rawCartCount } = useCart();
  const itemCount = mounted ? rawCartCount : 0;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    ...(user ? [{ href: dashboardHref, label: "Dashboard" }] : []),
  ];

  async function handleLogout() {
    try {
      await queryClient.cancelQueries();
      await signOut();
      queryClient.removeQueries();
      toast.success("Signed out successfully");
      setMobileOpen(false);
      router.replace("/");
    } catch {
      toast.error("Could not sign out. Please try again.");
    }
  }

  const cartHref =
    user?.role === ROLES.CUSTOMER
      ? "/dashboard/customer/cart"
      : user
        ? dashboardHref
        : "/login?redirect=/dashboard/customer/cart";

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-[background-color,border-color,padding,box-shadow] duration-250",
          scrolled
            ? "border-border bg-background/85 py-2.5 shadow-soft backdrop-blur-lg"
            : "border-transparent bg-background/70 py-4 backdrop-blur-md"
        )}
      >
        <div className="container-page flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
          >
            <span className="hidden xs:inline-flex">
              <Logo size="md" />
            </span>
            <span className="inline-flex xs:hidden">
              <Logo size="md" iconOnly />
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative inline-flex min-h-11 items-center rounded-xl px-4 text-sm font-semibold transition-colors",
                    active
                      ? "text-primary"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="public-nav-underline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeToggle />

            {(!user || role === ROLES.CUSTOMER) && (
              <Link
                href={cartHref}
                aria-label={`Shopping cart with ${itemCount} item${itemCount === 1 ? "" : "s"}`}
                className="relative inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-soft transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-elevated active:scale-[0.97]"
              >
                <ShoppingCart className="size-5" aria-hidden="true" />
                {itemCount > 0 && (
                  <span
                    key={itemCount}
                    className="animate-cart-bounce absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 py-0.5 text-[11px] font-bold leading-none text-accent-foreground tabular-nums shadow-soft"
                  >
                    {itemCount > 99 ? "99+" : itemCount}
                  </span>
                )}
              </Link>
            )}

            <div className="hidden items-center gap-2 md:flex">
              {authLoading ? (
                <div className="h-11 w-28 animate-pulse rounded-xl bg-skeleton" />
              ) : user ? (
                <Dropdown
                  trigger={({ open }) => (
                    <button
                      type="button"
                      className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pl-1.5 pr-3 text-sm font-semibold text-foreground shadow-soft transition-[border-color,background-color] hover:border-primary/50 hover:bg-elevated"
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
                      <span className="max-w-28 truncate">{user.name}</span>
                      <ChevronDown
                        className={cn(
                          "size-4 text-muted transition-transform duration-200",
                          open && "rotate-180"
                        )}
                      />
                    </button>
                  )}
                >
                  <div className="border-b border-border px-3 py-2.5">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-muted">{user.email}</p>
                    <Badge tone="primary" className="mt-1.5">
                      {ROLE_LABELS[role] || role}
                    </Badge>
                  </div>
                  <div className="py-1">
                    <Link
                      href={dashboardHref}
                      role="menuitem"
                      className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-foreground transition-colors hover:bg-elevated"
                    >
                      <LayoutDashboard className="size-4 text-primary" />
                      Dashboard
                    </Link>
                    {role === ROLES.CUSTOMER && (
                      <Link
                        href="/dashboard/customer/wishlist"
                        role="menuitem"
                        className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-foreground transition-colors hover:bg-elevated"
                      >
                        <Heart className="size-4 text-accent-text" />
                        Wishlist
                      </Link>
                    )}
                    <Link
                      href="/dashboard/profile"
                      role="menuitem"
                      className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-foreground transition-colors hover:bg-elevated"
                    >
                      <User className="size-4 text-muted" />
                      My Profile
                    </Link>
                  </div>
                  <div className="border-t border-border pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 text-left text-sm font-medium text-danger transition-colors hover:bg-danger/10"
                    >
                      <LogOut className="size-4" />
                      Logout
                    </button>
                  </div>
                </Dropdown>
              ) : (
                <>
                  <Button variant="ghost" href="/login">
                    Login
                  </Button>
                  <Button variant="primary" href="/register">
                    Register
                  </Button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground shadow-soft transition-colors hover:bg-elevated md:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        side="right"
        title="Navigation"
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <Logo size="md" />
          </div>

          {user && (
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-elevated/60 p-3.5">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "Profile"}
                  width={44}
                  height={44}
                  unoptimized
                  className="size-11 rounded-full object-cover ring-2 ring-primary/25"
                />
              ) : (
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {getInitials(user.name)}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {user.name}
                </p>
                <p className="truncate text-xs text-muted">{user.email}</p>
                <Badge tone="primary" className="mt-1">
                  {ROLE_LABELS[role] || role}
                </Badge>
              </div>
            </div>
          )}

          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors",
                    active
                      ? "bg-primary-soft text-primary"
                      : "text-foreground hover:bg-elevated"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            {user && (
              <>
                {role === ROLES.CUSTOMER && (
                  <>
                    <Link
                      href="/dashboard/customer/cart"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-semibold text-foreground hover:bg-elevated"
                    >
                      <span>My Cart</span>
                      {itemCount > 0 && (
                        <Badge tone="accent">{itemCount}</Badge>
                      )}
                    </Link>
                    <Link
                      href="/dashboard/customer/wishlist"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-12 items-center rounded-xl px-4 text-base font-semibold text-foreground hover:bg-elevated"
                    >
                      Wishlist
                    </Link>
                  </>
                )}
                <Link
                  href="/dashboard/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-base font-semibold text-foreground hover:bg-elevated"
                >
                  My Profile
                </Link>
              </>
            )}
          </nav>

          <div className="mt-auto border-t border-border pt-4">
            {user ? (
              <Button
                variant="danger"
                fullWidth
                onClick={handleLogout}
              >
                <LogOut className="size-4" />
                Logout
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      </Drawer>
    </>
  );
}
