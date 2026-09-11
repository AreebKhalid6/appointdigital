import { redirect } from "next/navigation";

/**
 * Packages and pricing are one page now — /pricing lists both the promotional
 * website and ecommerce families. This route stays so older links, bookmarks
 * and indexed URLs land on the replacement rather than a 404.
 */
export default function PackagesPage() {
  redirect("/pricing");
}
