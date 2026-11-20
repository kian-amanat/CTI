"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { SearchIcon } from "lucide-react";

// The dialog (Radix + the search logic) is fetched only once somebody shows interest in searching.
const SearchDialog = dynamic(() => import("@/components/site/search-dialog"), { ssr: false });

/**
 * Header search: a round icon button everywhere; the search panel opens on click. Also opens with "/" and
 * Ctrl/Cmd + K from anywhere on the page.
 */
export function SearchButton() {
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // fetch the dialog's code when the browser is idle, so the first keystrokes after "/" are not lost to a download
  useEffect(() => {
    const warm = () => void import("@/components/site/search-dialog");
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(warm, { timeout: 6000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(warm, 4000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey)) {
        e.preventDefault();
        setWanted(true);
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label="جستجوی محصول"
        aria-haspopup="dialog"
        aria-expanded={open}
        onPointerEnter={() => setWanted(true)}
        onPointerDown={() => setWanted(true)}
        onFocus={() => setWanted(true)}
        onClick={() => {
          setWanted(true);
          setOpen(true);
        }}
        className="inline-flex size-11 items-center justify-center rounded-full border border-ink/10 bg-card transition-colors duration-300 ease-out hover:bg-paper-deep lg:size-10"
      >
        <SearchIcon className="size-5 lg:size-[1.15rem]" aria-hidden="true" />
      </button>
      {wanted && <SearchDialog open={open} onOpenChange={setOpen} returnFocusTo={button} />}
    </>
  );
}
