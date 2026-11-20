import Link from "next/link";
import { categories, categoriesByGroup, groups } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { SectionHeading } from "@/components/site/section-heading";
import { CardArrow } from "@/components/site/card-arrow";
import { Picture } from "@/components/site/picture";
import { categoryCover } from "@/lib/images";
import { categoryPath } from "@/lib/jsonld";
import { faNumber } from "@/lib/format";

/**
 * Product directory: the catalog's groups, each one a card with a photo banner and a list of its categories
 * (small photo, name, product count). Every category link is real HTML, so crawlers and screen readers get the
 * whole tree; nothing moves on hover (rows only soften their background over 300 ms).
 */
export function CategoriesGrid() {
  return (
    <section aria-labelledby="categories-title" className="container-x py-16 sm:py-24 lg:py-36">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
        <SectionHeading
          id="categories-title"
          eyebrow="گروه‌های محصول"
          title="هر کاری، چسب مخصوص خودش را دارد"
          description={`${faNumber(categories.length)} گروه محصول در سه دستهٔ اصلی. گروه را باز کنید تا مدل‌ها، ابعاد و مشخصات فنی را ببینید.`}
        />
        <Link href="/products/" className="inline-flex min-h-11 shrink-0 items-center font-bold text-tape-deep underline-offset-8 hover:underline">
          همه محصولات ←
        </Link>
      </div>

      <div data-reveal-group className="mt-10 grid gap-4 sm:mt-14 lg:mt-20 lg:grid-cols-3 lg:gap-6">
        {groups.map((g) => {
          const list = categoriesByGroup(g.id);
          const count = list.reduce((n, c) => n + productsByCategory(c.slug).length, 0);
          const banner = list.map(categoryCover).find(Boolean);
          return (
            <section key={g.id} data-reveal-item aria-labelledby={`group-${g.id}`} className="overflow-hidden rounded-[1.6rem] border border-ink/10 bg-card sm:rounded-[2rem]">
              <div className="relative isolate flex min-h-40 items-end overflow-hidden bg-ink text-paper sm:min-h-48">
                {banner && (
                  <div className="absolute inset-0">
                    <Picture
                      image={banner.key}
                      alt=""
                      sizes="(min-width: 1024px) 33vw, calc(100vw - 2rem)"
                      plate
                      className="opacity-60"
                    />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
                <div className="relative w-full p-5 sm:p-7">
                  <p className="text-xs font-bold text-masking">
                    {faNumber(list.length)} گروه، {faNumber(count)} محصول
                  </p>
                  <h3 id={`group-${g.id}`} className="mt-2 text-xl leading-8 font-black sm:text-2xl">
                    {g.name}
                  </h3>
                </div>
              </div>

              <p className="px-5 pt-5 text-sm leading-7 text-muted-foreground sm:px-7">{g.description}</p>

              <ul className="p-2.5 sm:p-3.5">
                {list.map((c) => {
                  const cover = categoryCover(c);
                  const n = productsByCategory(c.slug).length;
                  return (
                    <li key={c.slug}>
                      <Link
                        href={categoryPath(c)}
                        prefetch={false}
                        className="group flex min-h-16 items-center gap-3.5 rounded-2xl px-2.5 py-2 transition-colors duration-300 ease-out hover:bg-paper-deep focus-visible:bg-paper-deep focus-visible:ring-3 focus-visible:ring-ink/40 focus-visible:outline-none"
                      >
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-paper-deep sm:size-14">
                          {cover && <Picture image={cover.key} alt="" sizes="56px" className="h-full w-full object-cover" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-bold">{c.name}</span>
                          <span className="block text-xs text-muted-foreground">{faNumber(n)} محصول</span>
                        </span>
                        <CardArrow tone="light" className="size-8" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
