import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { getImage } from "@/lib/images";
import { categoryPath, productPath } from "@/lib/jsonld";
import { faNumber } from "@/lib/format";
import { normalizeFa } from "@/lib/search-text";

export const dynamic = "force-static";

/**
 * The search box's index, built at `next build` into out/search-index.json. The search dialog downloads it the first
 * time it is opened, so no visitor pays for it on page load. Each entry: [type, title, subtitle, path, thumbnail,
 * searchable text]; "p" = product, "c" = category.
 */
export function GET() {
  const thumb = (key?: string) => {
    const img = key ? getImage(key) : undefined;
    return img ? img.url(img.sizes[0]) : "";
  };
  const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? "";

  const items = [
    ...categories.map((c) => {
      const first = products.find((p) => p.category === c.slug);
      return [
        "c",
        c.name,
        `${faNumber(products.filter((p) => p.category === c.slug).length)} محصول`,
        categoryPath(c),
        thumb(c.image ?? first?.image),
        normalizeFa([c.name, c.title, c.summary, ...c.keywords].join(" ")),
      ];
    }),
    ...products.map((p) => [
      "p",
      p.name,
      categoryName(p.category),
      productPath(p),
      thumb(p.image),
      normalizeFa([p.name, p.shortName, p.brand ?? "", p.model ?? "", categoryName(p.category), p.summary, ...p.keywords, ...p.features].join(" ")),
    ]),
  ];
  return Response.json(items);
}
