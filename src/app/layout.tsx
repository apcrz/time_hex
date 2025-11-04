import "./globals.css";
import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TopBar } from "@/components/TopBar";

export const metadata: Metadata = {
  title: "Gerenciador de Módulos",
  description: "Gerenciador de Módulos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-theme="light">
      <body>
        <ThemeProvider>
          <div className="drawer lg:drawer-open h-screen">
            <input id="sidebar-drawer" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col overflow-hidden">
              <TopBar />

              <main className="flex-1 overflow-y-auto bg-base-100 p-6">
                {children}
              </main>
            </div>

            <div className="drawer-side z-50">
              <label
                htmlFor="sidebar-drawer"
                aria-label="close sidebar"
                className="drawer-overlay"
              ></label>
              <Sidebar />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
