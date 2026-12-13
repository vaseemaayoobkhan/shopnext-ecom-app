import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "ShopNext - E-Commerce",
  description: "A Next.js e-commerce application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />

          <main>{children}</main>

          <footer className="bg-dark text-white text-center py-4 mt-5">
            <div className="container">
              <p className="mb-1">
                © 2026 ShopNext. All rights reserved.
              </p>

              <small>
                Built with Next.js
              </small>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}