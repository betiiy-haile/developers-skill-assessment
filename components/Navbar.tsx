import Link from "next/link";
import React from "react";

const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 w-full z-30 flex items-center justify-between h-20 px-28 bg-zinc-950/70 backdrop-blur-md">
    <div className="flex items-center justify-center gap-8">
      <Link
        href="/"
        className="relative font-bold text-xl md:text-3xl tracking-tight z-10 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-light)] to-[var(--accent-dark)] text-transparent bg-clip-text"
      >
        DevSkill
      </Link>
      <Link
        href="/take-test"
        className="text-zinc-300 font-light hover:text-[var(--accent)]"
      >
        Take Test
      </Link>
    </div>

    <div className="relative z-10 flex gap-3 items-center">
      <Link
        href="/login"
        className="px-5 py-2 rounded-md text-sm transition-transform hover:scale-105 font-light border border-[color:var(--accent)] text-[color:var(--accent)]"
        style={{ background: "transparent" }}
      >
        Login
      </Link>
      <Link
        href="/signup"
        className="px-5 py-2 rounded-md text-sm transition-transform hover:scale-105 font-light border border-[color:var(--accent)] text-[color:var(--accent)]"
        style={{ background: "transparent" }}
      >
        Get Started
      </Link>
    </div>
  </nav>
);

export default Navbar;
