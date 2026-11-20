/**
 * Turns Persian/Arabic text into one comparable form, so «كيش» and «کیش», «۱۲۳» and «123», or a word with or without
 * a half-space all match each other.
 */
export function normalizeFa(input: string): string {
  return input
    .replace(/[يىئ]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ۀة]/g, "ه")
    .replace(/[أإآ]/g, "ا")
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[ً-ٰٟ‌‍‏‎]/g, "")
    .replace(/[-–—_/()«».,،:؛"']/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}
