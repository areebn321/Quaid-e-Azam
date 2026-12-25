"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { archiveLinks } from "@/data/collections";
import SlidingIndicator from "../SlidingIndicator";
import ThemeToggle from "./ThemeToggle";
import SearchOverlay from "./SearchOverlay";

const links = [
  ["Home", "/"],
  ["Journey", "/journey"],
  ["Timeline", "/timeline"],
  ["Biography", "/biography"],
  ["Archive", "/archive"],
];

const collections = [...archiveLinks, ["Pakistan Movement", "/movement"], ["Sources", "/sources"]];

export default function Header() {
  const pathname = usePathname();
  const collection = collections.find(([, href]) => href === pathname);
  const currentLabel = (collection ?? links.find(([, href]) => href === pathname))?.[0];
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const menuButton = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    if (!menu) return undefined;
    const menuTrigger = menuButton.current;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenu(false);
        menuTrigger?.focus({ preventScroll: true });
      }
      if (event.key !== "Tab") return;
      const focusable = [...document.querySelectorAll("[data-nav-dialog] a, [data-nav-dialog] button")];
      if (focusable.length < 2) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKeyDown);
      menuTrigger?.focus({ preventScroll: true });
    };
  }, [menu]);

  return (
    <>
      <header className="site-header">
        <div className="container-wide site-header-inner">
          <Link className="brand-lockup" href="/">
            <Image src="/images/jinnah-portrait-medallion.png" alt="" width={42} height={42} priority />
            <span>
              <strong className="serif">JINNAH LEGACY</strong>
              <small>
                <span className="brand-description">Digital historical archive</span>
                <span key={pathname} className="mobile-current-page" aria-hidden="true">{currentLabel}</span>
              </small>
            </span>
          </Link>
          <nav className="primary-nav" aria-label="Primary navigation">
            {links.map(([label, href]) => {
              const section = href === "/archive" && collection;
              const current = pathname === href ? "page" : section ? "location" : undefined;
              return <Link key={href} href={href} aria-current={current}>{label}</Link>;
            })}
            <SlidingIndicator selection={pathname} preview />
          </nav>
          <div className="site-header-actions">
            <button className="icon-button" type="button" onClick={() => setSearch(true)} aria-label="Search the archive">
              <Search size={18} />
            </button>
            <ThemeToggle className="icon-button" />
            <button ref={menuButton} className="icon-button mobile-menu-trigger" type="button" onClick={() => setMenu(true)} aria-label="Open navigation menu" aria-expanded={menu}>
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <div className="nav-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setMenu(false); }}>
          <nav className="nav-dialog" data-nav-dialog role="dialog" aria-modal="true" aria-label="Site navigation">
            <div className="nav-dialog-heading">
              <div className="brand-lockup"><Image src="/images/jinnah-portrait-medallion.png" alt="" width={38} height={38} /><span><strong className="serif">JINNAH LEGACY</strong><small>Explore the archive</small></span></div>
              <button ref={closeButton} className="icon-button" type="button" onClick={() => setMenu(false)} aria-label="Close navigation menu"><X /></button>
            </div>
            {links.map(([label, href], index) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenu(false)}><span>{String(index + 1).padStart(2, "0")}</span>{label}</Link>)}
            <div className="nav-collections">
              {collections.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenu(false)}>{label}</Link>)}
            </div>
            <button className="nav-dialog-search" type="button" onClick={() => { setMenu(false); setSearch(true); }}><Search size={17} /> Search the archive</button>
          </nav>
        </div>
      )}
      <SearchOverlay open={search} setOpen={setSearch} />
    </>
  );
}
