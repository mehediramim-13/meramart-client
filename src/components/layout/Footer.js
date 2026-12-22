import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import Logo from "@/components/ui/Logo";

function XLogo({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21z" />
    </svg>
  );
}

const MARKET_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Browse All Groceries" },
  { href: "/shop?discounted=true", label: "Special Offers" },
  { href: "/shop?inStock=true", label: "Fresh In Stock" },
];

const ACCOUNT_LINKS = [
  { href: "/login", label: "Sign In" },
  { href: "/register", label: "Create Account" },
  { href: "/dashboard/customer", label: "Customer Dashboard" },
  { href: "/dashboard/manager", label: "Store Manager Hub" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-footer text-footer-foreground">
      <div className="container-page pb-24 pt-14 sm:pb-20 sm:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="inline-flex">
              <Logo variant="light" size="md" />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-footer-muted">
              MeraMart connects you directly with verified neighbourhood grocery
              stores for farm-fresh produce, everyday essentials, and fast
              doorstep delivery across Dhaka.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-medium text-footer-foreground/90">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <Truck className="size-3.5 text-[#fdba74]" aria-hidden="true" />
                Free delivery over ৳1,000
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <ShieldCheck
                  className="size-3.5 text-[#fdba74]"
                  aria-hidden="true"
                />
                COD &amp; Stripe Secured
              </span>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-footer-foreground">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-sm text-footer-muted">
              {MARKET_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#fdba74]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-footer-foreground">
              Account
            </h3>
            <ul className="space-y-2.5 text-sm text-footer-muted">
              {ACCOUNT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#fdba74]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-footer-foreground">
              Contact &amp; Hours
            </h3>
            <ul className="space-y-3 text-sm text-footer-muted">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-[#fdba74]"
                  aria-hidden="true"
                />
                <span>House 24, Road 11, Banani, Dhaka 1213</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="size-4 shrink-0 text-[#fdba74]"
                  aria-hidden="true"
                />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="size-4 shrink-0 text-[#fdba74]"
                  aria-hidden="true"
                />
                <span>support@meramart.com</span>
              </li>
            </ul>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MeraMart on X"
                className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-footer-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <XLogo className="size-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MeraMart on Instagram"
                className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-footer-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MeraMart on Facebook"
                className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-footer-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <FacebookIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-xs text-footer-muted sm:flex-row">
          <p>&copy; {year} MeraMart. All rights reserved.</p>
          <p>Fresh Local Groceries &middot; Smart Neighbourhood Delivery</p>
        </div>
      </div>
    </footer>
  );
}
