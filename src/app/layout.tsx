import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Providers from "@/components/Providers";
import { Toaster } from "react-hot-toast";

export const metadata = { title: "Expense Hack", description: "Odoo Hackathon app" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F8FAFC] text-gray-900">
        <Providers>
          <div className="flex min-h-dvh">
            <Sidebar />
            <div className="flex-1">
              <Header />
              <main className="page">{children}</main>
            </div>
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
