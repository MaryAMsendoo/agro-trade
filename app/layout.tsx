import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: { template: "%s | agrotrade", default: "agrotrade || Farm to Market" },
  description: "Connecting Benue State's agricultural value chain | farmers, buyers, transporters, and storage facilities.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
