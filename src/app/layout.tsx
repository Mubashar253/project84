import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Mubashar Hassan | AI Startup",
  description: "VIP International AI Portfolio Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="container mx-auto px-4 py-8 min-h-[70vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
