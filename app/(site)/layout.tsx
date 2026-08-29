import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileContactBar from "@/components/layout/MobileContactBar";

/**
 * Layout specifically for all public-facing site pages.
 * Renders the Header, Footer, and Mobile Contact Bar around children.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1 flex-col">
        {children}
      </div>
      <Footer />
      {/* Extra padding for mobile contact bar */}
      <div className="h-14 lg:hidden" aria-hidden="true" />
      <MobileContactBar />
    </div>
  );
}
