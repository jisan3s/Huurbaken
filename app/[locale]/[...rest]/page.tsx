import { notFound } from "next/navigation";

// Any unknown path under /nl or /en renders the branded, localized app/[locale]/not-found.tsx
// (inside the site layout) instead of Next.js's unstyled default 404.
export default function CatchAll() {
  notFound();
}
