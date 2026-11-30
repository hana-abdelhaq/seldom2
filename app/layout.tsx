import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import Toast from "@/components/Toast";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-outfit" });

export const metadata: Metadata = { title: "Seldom Bake Shop", description: "Warm cookies, brownies and coffee." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans">
        <StoreProvider>
          <Nav />
          <CartDrawer />
          <main>{children}</main>
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
