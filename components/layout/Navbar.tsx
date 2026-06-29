"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import Logo from "@/components/ui/Logo";

import { navigation } from "@/lib/constants/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Link href="/">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-medium text-slate-300 transition hover:text-emerald-400"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Book Consultation
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-white/10 bg-slate-800 p-3 text-white lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {open && (
        <div className="border-t border-white/10 bg-slate-900 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-6">

            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg py-3 text-slate-300 transition hover:text-emerald-400"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/contact"
              className="mt-6 rounded-xl bg-emerald-600 px-5 py-3 text-center font-semibold text-white"
            >
              Book Consultation
            </Link>

          </nav>
        </div>
      )}
    </header>
  );
}