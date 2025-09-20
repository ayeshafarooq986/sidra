import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Engineers",
  description: "Engineering Solutions and Services Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-gray-800 text-white p-4 shadow-md">
          <nav className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Tech Engineers</h1>
            <ul className="flex gap-6 text-lg">
              <li>
                <Link href="/" className="hover:text-yellow-300">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-300">About</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="max-w-6xl mx-auto p-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center p-4 mt-10">
          © {new Date().getFullYear()} Tech Engineers. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
