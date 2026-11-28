import Link from "next/link";
import { getCategory } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { SectionHeading } from "@/components/site/section-heading";
import { ProductCard } from "@/components/product/product-card";
import { CallButton, WhatsAppButton } from "@/components/site/contact-buttons";
import { categoryPath } from "@/lib/jsonld";

const SLUG = "cliche-flexo-double-sided-tape";
/** The order the client names the three brands in */
const ORDER = ["tesa", "3M", "Lohmann"];

/** The client's most important product line, so it gets its own band right under the hero. */
export function ClicheSpotlight() {
  const category = getCategory(SLUG);
  if (!category) return null;
  const items = productsByCategory(SLUG).toSorted((a, b) => ORDER.indexOf(a.brand ?? "") - ORDER.indexOf(b.brand ?? ""));
  return (
    <section aria-labelledby="cliche-title" className="container-x pt-16 sm:pt-24 lg:pt-32">
      <div className="rounded-[1.8rem] border border-ink/10 bg-paper-deep p-4 sm:rounded-[2.4rem] sm:p-8 lg:p-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
          <SectionHeading
            id="cliche-title"
            eyebrow="تخصص ما: tesa، 3M و Lohmann"
            title="چسب دوطرفه‌ی کلیشه"
            description="چسب‌های دو طرفه‌ی کلیشه مخصوص سیلندر چاپ با میکرون‌های مختلف. مشخصات سیلندر و کلیشه‌تان را بگویید تا مدل مناسب را پیشنهاد دهیم."
          />
          <div data-cta className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <CallButton trackLabel="cliche-spotlight" />
            <WhatsAppButton trackLabel="cliche-spotlight" />
          </div>
        </div>

        <ul data-reveal-group className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-5">
          {items.map((p) => (
            <li key={p.slug} data-reveal-item className="grid">
              <ProductCard product={p} sizes="(min-width: 1280px) 22rem, (min-width: 640px) 30vw, calc(100vw - 4rem)" />
            </li>
          ))}
        </ul>

        <Link href={categoryPath(category)} className="mt-6 inline-flex min-h-11 items-center font-bold text-tape-deep underline-offset-8 hover:underline sm:mt-8">
          راهنما و همه‌ی چسب‌های کلیشه ←
        </Link>
      </div>
    </section>
  );
}
