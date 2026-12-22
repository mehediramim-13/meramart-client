import "./globals.css";

export const metadata = {
  title: "MeraMart - Smart Grocery Marketplace & Delivery",
  description:
    "Shop fresh groceries from trusted local stores and get them delivered fast with MeraMart.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
