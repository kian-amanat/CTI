import { Logo } from "@/components/site/logo";
import { NavLinks } from "@/components/site/nav-links";
import { SearchButton } from "@/components/site/search-button";
import { MobileNav } from "@/components/site/mobile-nav";
import { CallButton, WhatsAppButton } from "@/components/site/contact-buttons";
import { HeaderScrollState } from "@/components/site/header-scroll-state";
import { categoriesByGroup, groups } from "@/data/categories";

// only what the menu shows, so the full category data never travels with the client code
const menuCategories = groups.map((g) => ({
  id: g.id,
  name: g.name,
  items: categoriesByGroup(g.id).map(({ slug, name }) => ({ slug, name })),
}));

export function Header() {
  return (
    <header
      id="site-header"
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-paper/80 backdrop-blur-xl"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        پرش به محتوای اصلی
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Logo />
        <nav aria-label="منوی اصلی" className="hidden lg:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-2">
          <SearchButton />
          <CallButton className="hidden h-10 sm:inline-flex" trackLabel="header" />
          <MobileNav categories={menuCategories}>
            <CallButton className="w-full" trackLabel="mobile-menu" showNumber />
            <WhatsAppButton className="w-full" trackLabel="mobile-menu" />
          </MobileNav>
        </div>
      </div>
      <HeaderScrollState />
    </header>
  );
}
