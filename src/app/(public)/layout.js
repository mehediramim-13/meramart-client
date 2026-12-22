import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import TopProgress from "@/components/layout/TopProgress";
import PageTransition from "@/components/layout/PageTransition";

export default function PublicLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SmoothScroll />
      <TopProgress />
      <Navbar />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
