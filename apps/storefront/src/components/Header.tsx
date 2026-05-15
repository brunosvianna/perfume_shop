'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { mainNav } from '@/config/navigation';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-iris-deep/10 bg-cream/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:py-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Maison des Parfums — Home">
          <Image src="/logo.png" alt="" width={40} height={40} className="h-10 w-10" />
          <span className="hidden font-display text-xl font-light text-obsidian sm:inline-block">
            Maison <span className="italic text-iris-deep">des</span> Parfums
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Principal">
          <ul className="flex items-center gap-7 text-sm">
            {mainNav.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 py-2 text-obsidian/80 transition-colors hover:text-iris-deep"
                >
                  {item.label}
                  {item.children && (
                    <svg
                      aria-hidden
                      viewBox="0 0 20 20"
                      className="h-3 w-3 fill-current opacity-60"
                    >
                      <path d="M5 7l5 6 5-6H5z" />
                    </svg>
                  )}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                    <ul className="min-w-[180px] rounded-md border border-iris-deep/10 bg-cream py-2 shadow-lg">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block px-4 py-2 text-sm text-obsidian/80 hover:bg-iris/10 hover:text-iris-deep"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-obsidian lg:hidden"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-2">
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-iris-deep/10 bg-cream lg:hidden">
          <nav className="mx-auto max-w-6xl px-4 py-4 sm:px-6" aria-label="Mobile">
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 font-medium text-obsidian"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="ml-4 mt-1 space-y-1 border-l border-iris-deep/15 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-sm text-obsidian/70"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
