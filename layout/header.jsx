"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isSticky ? "bg-black shadow-2xl" : "bg-transparent"
      }`}
    >
      <nav className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-5 py-4 px-4">
        {[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Services", path: "/services" },
          { name: "Contact", path: "/contact" },
        ].map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className="text-white text-base sm:text-lg font-bold transition-all duration-300 hover:[text-shadow:_0_0_16px_rgba(0,255,150,0.5),_0_0_32px_rgba(0,255,120,0.3)]"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
