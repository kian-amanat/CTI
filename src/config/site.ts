/**
 * Every business detail the site shows lives here.
 *
 * Brand name, tagline and logo: the client's CTI logo files.
 * Phone, WhatsApp, Bale, address and map pin: sent by the client (one mobile line serves all three).
 * No email and no Instagram on purpose: the client has neither.
 */

export const siteConfig = {
  /** Brand name as written in the client's logo: header, footer, installed-app name */
  name: "چسب طیف ایران",
  /** Full name used in titles and structured data */
  legalName: "چسب طیف ایران (CTI)",
  /** Latin name shown under the Persian name in the logo lockup */
  nameEn: "Chasb Teyf Iran",
  /** The letters of the logo (also the outlined wordmark in the footer) */
  mark: "CTI",
  /** The client's own tagline, printed on their logo card */
  tagline: "تهیه و عرضه برترین برندهای چسب دوطرفه",
  description:
    "چسب طیف ایران (CTI): تهیه و عرضه برترین برندهای چسب دوطرفه و نوار چسب صنعتی؛ سلولزی، شیشه‌ای، فوم، ژله‌ای، آلومینیومی، برزنتی، کنفی و بسته‌بندی از برندهای tesa، Lohmann، 3M، NITTO و QUICK TAPE. استعلام قیمت روز تلفنی.",
  /** Canonical domain. Override with NEXT_PUBLIC_SITE_URL for staging builds. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://chasbteyfiran.com").replace(/\/$/, ""),
  /** Set NEXT_PUBLIC_NOINDEX=true on staging/preview deployments so they never get indexed. */
  noindex: process.env.NEXT_PUBLIC_NOINDEX === "true",
  /** Token from Google Search Console ("HTML tag" verification method). Optional. */
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  locale: "fa_IR",

  /** The store's landlines (sent by the client). The first one is behind every "call" button; the mobile serves WhatsApp and Bale. */
  phones: [
    { display: "۰۲۱-۳۳۹۵۱۷۰۸", tel: "+982133951708" },
    { display: "۰۲۱-۳۳۹۴۷۹۰۴", tel: "+982133947904" },
  ],
  mobile: { display: "۰۹۱۲-۱۷۶-۴۹۸۰", tel: "+989121764980" },
  /** Same number: the client confirmed it is on WhatsApp and Bale. */
  whatsapp: { display: "۰۹۱۲-۱۷۶-۴۹۸۰", number: "989121764980" },
  /** No public email and no Instagram: the client does not want them shown. */
  email: undefined as string | undefined,
  address: {
    /** The one address used everywhere on the site (pages, footer, meta descriptions, structured data) */
    street: "تهران، خیابان فردوسی جنوبی، بالاتر از خیابان سخایی، پلاک ۱۹۱، فروشگاه هنر",
    locality: "تهران",
    region: "استان تهران",
    country: "IR",
  },
  /** Link the client sent from Google Maps. */
  mapUrl: "https://maps.app.goo.gl/tjLay8Yk5PhZmKJQ6",
  social: {
    bale: "https://ble.ir/+989121764980",
  },
  /** Brands that appear in the client's catalogs and shop photos. Shown as text, no logos. */
  brands: ["tesa", "Lohmann", "3M", "NITTO", "QUICK TAPE", "TOP TAPE"],
} as const;

/** Main number for call buttons and structured data */
/** The number behind every "call" button: the store's first landline, not the owner's own mobile. */
export const primaryPhone = siteConfig.phones[0];

/**
 * The person who built the site (footer credit). Hidden until `enabled` is true and the
 * fields are filled in.
 */
export const developer = {
  enabled: false,
  name: "",
  nameEn: "",
  role: "طراح و توسعه‌دهنده وب",
  pitch: "",
  links: [] as { label: string; href: string; kind: "linkedin" | "email" | "telegram" }[],
};

export const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/products/", label: "محصولات" },
  { href: "/about/", label: "درباره ما" },
  { href: "/contact/", label: "تماس با ما" },
] as const;
