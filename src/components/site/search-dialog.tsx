"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { SearchIcon, XIcon } from "lucide-react";
import { normalizeFa } from "@/lib/search-text";
import { cx } from "@/lib/cx";
import { siteConfig } from "@/config/site";

type Entry = { type: "p" | "c"; title: string; sub: string; path: string; thumb: string; text: string; norm: string };

let cache: Promise<Entry[]> | null = null;
const load = () =>
  (cache ??= fetch("/search-index.json")
    .then((r) => r.json() as Promise<[string, string, string, string, string, string][]>)
    .then((rows) =>
      rows.map(([type, title, sub, path, thumb, text]) => ({ type: type as "p" | "c", title, sub, path, thumb, text, norm: normalizeFa(title) })),
    )
    .catch(() => {
      cache = null;
      return [] as Entry[];
    }));

const LIMIT = 8;

/** Every word typed must appear; a hit in the title ranks above one in the description. */
function search(entries: Entry[], query: string): Entry[] {
  const words = normalizeFa(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const scored: [number, Entry][] = [];
  for (const e of entries) {
    let score = 0;
    let ok = true;
    for (const w of words) {
      if (e.norm.startsWith(w)) score += 6;
      else if (e.norm.includes(w)) score += 4;
      else if (e.text.includes(w)) score += 1;
      else {
        ok = false;
        break;
      }
    }
    if (ok) scored.push([score + (e.type === "c" ? 2 : 0), e]);
  }
  return scored.sort((a, b) => b[0] - a[0]).slice(0, LIMIT).map(([, e]) => e);
}

export default function SearchDialog({
  open,
  onOpenChange,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusTo: React.RefObject<HTMLElement | null>;
}) {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // the panel grows out of the search button: tell the CSS where the button is, relative to the panel
  useLayoutEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const btn = returnFocusTo.current;
    if (!panel || !btn) return;
    const b = btn.getBoundingClientRect();
    const r = panel.getBoundingClientRect();
    panel.style.setProperty("--ox", `${b.left + b.width / 2 - r.left}px`);
    panel.style.setProperty("--oy", `${b.top + b.height / 2 - r.top}px`);
  }, [open, returnFocusTo]);

  useEffect(() => {
    let alive = true;
    load().then((e) => alive && setEntries(e));
    return () => {
      alive = false;
    };
  }, []);

  const results = useMemo(() => (entries ? search(entries, query) : []), [entries, query]);
  const suggestions = useMemo(() => (entries ?? []).filter((e) => e.type === "c").slice(0, 6), [entries]);
  const shown = query.trim() ? results : suggestions;

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (e: Entry) => {
    onOpenChange(false);
    router.push(e.path);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, shown.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && shown[active]) {
      e.preventDefault();
      go(shown[active]);
    }
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(v) => {
        if (!v) setQuery("");
        setActive(0);
        onOpenChange(v);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="search-overlay fixed inset-0 z-[60] bg-ink/45" />
        <Dialog.Content
          ref={panelRef}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnFocusTo.current?.focus();
          }}
          className="search-panel fixed inset-x-3 top-3 z-[60] mx-auto flex max-h-[calc(100dvh-1.5rem)] max-w-2xl flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-2xl sm:top-[10vh] sm:max-h-[78dvh]"
        >
          <Dialog.Title className="sr-only">جستجوی محصول</Dialog.Title>
          <Dialog.Description className="sr-only">نام محصول، نوع چسب یا برند را بنویسید</Dialog.Description>

          <div className="flex items-center gap-3 border-b border-ink/10 px-4 py-3">
            <SearchIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              ref={inputRef}
              autoFocus
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="مثلاً چسب برزنتی، فوم دوطرفه، tesa…"
              aria-label="جستجوی محصول"
              className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground/70"
            />
            {query && (
              <button
                type="button"
                aria-label="پاک کردن عبارت"
                onClick={() => {
                  setQuery("");
                  setActive(0);
                  inputRef.current?.focus();
                }}
                className="inline-flex h-8 shrink-0 items-center rounded-full bg-paper-deep px-3 text-xs font-bold text-muted-foreground transition-colors duration-300 ease-out hover:text-ink"
              >
                پاک کردن
              </button>
            )}
            <Dialog.Close
              aria-label="بستن جستجو"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-card transition-colors duration-300 ease-out hover:bg-paper-deep"
            >
              <XIcon className="size-5" />
            </Dialog.Close>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2" data-lenis-prevent>
            {entries === null ? (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground">در حال بارگذاری…</p>
            ) : (
              <>
                <p className="px-3 pt-2 pb-1 text-xs font-bold text-muted-foreground">
                  {query.trim() ? `${results.length.toLocaleString("fa-IR")} نتیجه` : "گروه‌های پرمراجعه"}
                </p>
                {shown.length > 0 ? (
                  <ul ref={listRef} role="listbox" aria-label="نتایج جستجو">
                    {shown.map((e, i) => (
                      <li key={e.path} role="option" aria-selected={i === active} data-index={i} className="search-item" style={{ animationDelay: `${Math.min(i, 7) * 40 + 160}ms` }}>
                        <button
                          type="button"
                          onClick={() => go(e)}
                          onMouseMove={() => setActive(i)}
                          className={cx(
                            "flex min-h-16 w-full items-center gap-3.5 rounded-2xl px-2.5 py-2 text-start transition-colors duration-200 ease-out",
                            i === active ? "bg-paper-deep" : "bg-transparent",
                          )}
                        >
                          <span className="size-12 shrink-0 overflow-hidden rounded-xl bg-paper-deep">
                            {e.thumb && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={e.thumb} alt="" width={48} height={48} loading="lazy" className="size-full object-cover" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="line-clamp-2 block text-sm leading-6 font-bold">{e.title}</span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {e.type === "c" ? `گروه، ${e.sub}` : e.sub}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-10 text-center">
                    <p className="font-bold">محصولی با این نام پیدا نشد</p>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      کلمهٔ ساده‌تری امتحان کنید (مثلاً «برزنتی» یا «دوطرفه») یا مستقیم با ما تماس بگیرید:
                    </p>
                    <a href={`tel:${siteConfig.mobile.tel}`} dir="ltr" className="mt-3 inline-flex min-h-11 items-center font-bold text-tape-deep">
                      {siteConfig.mobile.display}
                    </a>
                  </div>
                )}
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
