"use client";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="border-b border-[var(--line)] bg-[var(--paper)]">
    <div className="container flex h-20 items-center justify-between">
      <Link href="/" className="text-xl font-semibold tracking-[.22em]">SEPO <span className="font-normal text-[var(--accent)]">GUITARES</span></Link>
      <button className="text-xs uppercase tracking-widest md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button>
      <nav className={(open ? "flex " : "hidden ") + "absolute left-0 right-0 top-20 z-20 flex-col gap-6 border-b border-[var(--line)] bg-[var(--paper)] p-6 text-xs uppercase tracking-[.16em] md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0"}>
        <Link href="/catalogue" onClick={() => setOpen(false)}>Le catalogue</Link>
        <Link href="/#maison" onClick={() => setOpen(false)}>La maison</Link>
        <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </nav>
    </div>
  </header>;
}