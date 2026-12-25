"use client";
import { usePathname } from "next/navigation";

/**
 * Wraps the global header, footer and mobile bar. Ads landing pages under /lp/* get none of
 * them: a paid click should see one offer and one form, not the site's navigation.
 * /healthcare is a self-contained overview page with its own header, section menu and footer.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/lp/") || path === "/healthcare") return null;
  return <>{children}</>;
}
