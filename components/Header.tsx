"use client";

import { useEffect, useState } from "react";
import { Brand } from "@/components/Brand";

interface HeaderProps {
  onFocusPrompt: () => void;
}

export function Header({ onFocusPrompt }: HeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open && !document.querySelector("dialog[open]")) {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function follow(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setOpen(false);
    onFocusPrompt();
  }

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <Brand />
        <button
          className="menu-toggle"
          id="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(value => !value)}
        >
          <span className="menu-toggle-label">{open ? "Close" : "Menu"}</span>
          <span className="menu-icon" aria-hidden="true"><span></span><span></span></span>
        </button>
        <nav className={`site-nav${open ? " is-open" : ""}`} id="site-nav" aria-label="Primary" onClick={() => setOpen(false)}>
          <a href="#why">Why Lectern</a>
          <a href="#how">How it works</a>
          <a href="#templates">Themes</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a href="/dashboard">Dashboard</a>
          <a className="header-cta" href="#make" data-focus-prompt onClick={follow}>Make a deck</a>
        </nav>
      </div>
    </header>
  );
}
