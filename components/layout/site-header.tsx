"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const closeMenu = React.useCallback(() => setOpen(false), []);

  return (
    <header className="sticky top-0 z-[60] border-b border-line-strong bg-white/[0.93] backdrop-blur-[14px]">
      <div className="mx-auto flex h-[74px] max-w-[1160px] items-center justify-between gap-6 px-6 sm:px-8">
        <Link
          href="/"
          aria-label="Nextora home"
          className="flex flex-none items-center"
        >
          <Image
            src="/brand/nextora-logo.png"
            alt="Nextora"
            width={1834}
            height={676}
            priority
            className="block h-8 w-auto"
            style={{ width: "auto" }}
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-[15px] py-2.5 font-sans text-[14.5px] font-semibold transition-colors duration-200 hover:text-brand",
                  active ? "text-brand" : "text-charcoal",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-[15px] bottom-[3px] h-[2.5px] rounded-[2px] bg-brand transition-opacity duration-[250ms]",
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Start a project</Link>
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-[10px] text-charcoal md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line-strong bg-white md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1160px] flex-col gap-1 px-6 py-4"
          >
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    "rounded-[10px] px-3 py-3 font-sans text-[15px] font-semibold transition-colors",
                    active
                      ? "bg-surface-alt text-brand"
                      : "text-charcoal hover:bg-surface-alt",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button asChild size="sm" className="mt-2 w-full">
              <Link href="/contact" onClick={closeMenu}>
                Start a project
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
