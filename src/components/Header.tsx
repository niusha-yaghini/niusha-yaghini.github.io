"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import {
  MotionConfig,
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { navigation, profile } from "@/data/profile";
import { toggleTheme } from "@/lib/theme";
import { BrandIcon, Wordmark } from "./Brand";

export function Header() {
  const path = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = navigation.map(({ href, label }) => {
    const active = path === href || path.startsWith(href + "/");
    return (
      <Link
        className="navlink"
        key={href}
        href={href}
        aria-current={
          active ? (path === href ? "page" : "location") : undefined
        }
        onClick={() => setOpen(false)}
      >
        {label}
      </Link>
    );
  });
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Wordmark
          name={profile.name.toUpperCase()}
          onNavigate={() => setOpen(false)}
        />
        <nav aria-label="Main" className="hidden md:flex gap-7 lg:gap-9">
          {links}
        </nav>
        <div className="header-actions relative flex items-center gap-3">
          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            <Sun size={19} strokeWidth={1.75} aria-hidden="true" />
            <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
            <span className="theme-tooltip">
              <span>Switch to dark mode</span>
              <span>Switch to light mode</span>
            </span>
          </button>
          <a className="action github" href={profile.github}>
            <BrandIcon network="github" size={17} />
            GitHub <ArrowUpRight size={15} />
          </a>
          <button
            ref={toggle}
            type="button"
            className="md:hidden grid place-items-center size-11"
            aria-controls={open ? "mobile-nav" : undefined}
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <MotionConfig reducedMotion="user" skipAnimations={!!reduced}>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              className="md:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="wrap flex flex-col">
                {links}
                <Link
                  className="navlink"
                  href="/experience"
                  onClick={() => setOpen(false)}
                >
                  Experience
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}
