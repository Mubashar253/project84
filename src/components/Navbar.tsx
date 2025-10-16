"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* ✅ Name + Pic */}
        <div className="flex items-center gap-3">
          <Image
            src="/mubashar.jpg"
            alt="Malik Mubashar Hassan"
            width={45}
            height={45}
            className="rounded-full border border-gray-300"
          />
          <span className="font-bold text-lg text-blue-700">
            Malik Mubashar Hassan
          </span>
        </div>

        {/* ✅ Nav Links */}
        <nav className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-blue-600 transition ${
                pathname === link.href ? "text-blue-600 font-semibold" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
