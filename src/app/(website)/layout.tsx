import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/animations/PageTransition";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageTransition />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
