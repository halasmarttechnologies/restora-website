import { NextResponse, type NextRequest } from "next/server";

import { comingSoonDecision } from "@/lib/coming-soon";

const COMING_SOON_PATH = "/coming-soon";
const PREVIEW_COOKIE = "restora_preview";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

/**
 * "Under development" gate, run before every page request.
 *
 * - The site is LIVE. Coming-soon mode is off unless the `COMING_SOON` environment variable
 *   is `on` (set it in Vercel to put the site back under development; no code change needed).
 * - Customers see the coming-soon page at `/`; every other page redirects there.
 * - The owner previews the real site by visiting `/?preview=<PREVIEW_KEY>` once (a private,
 *   httpOnly cookie for 30 days) and stops with `/?preview=off`. `PREVIEW_KEY` is a secret set
 *   only in the hosting environment, never in the code.
 */
export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const decision = comingSoonDecision({
    enabled: process.env.COMING_SOON === "on",
    pathname: nextUrl.pathname,
    previewParam: nextUrl.searchParams.get("preview"),
    previewCookie: request.cookies.get(PREVIEW_COOKIE)?.value,
    previewKey: process.env.PREVIEW_KEY,
  });

  switch (decision.action) {
    case "allow":
      return NextResponse.next();

    case "show-coming-soon":
      return NextResponse.rewrite(new URL(COMING_SOON_PATH, request.url));

    case "redirect-home":
      return NextResponse.redirect(new URL("/", request.url));

    case "start-preview": {
      // Same page, without the key in the address (so it isn't kept in history or shared).
      const target = new URL(nextUrl);
      target.searchParams.delete("preview");
      const response = NextResponse.redirect(target);
      response.cookies.set(PREVIEW_COOKIE, process.env.PREVIEW_KEY ?? "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: THIRTY_DAYS,
      });
      return response;
    }

    case "end-preview": {
      const response = NextResponse.redirect(new URL("/", request.url));
      response.cookies.delete(PREVIEW_COOKIE);
      return response;
    }
  }
}

export const config = {
  // Pages only: never Next.js assets, images, videos, icons or the web manifest.
  matcher: [
    "/((?!_next/static|_next/image|images/|videos/|icons/|favicon\\.ico|manifest\\.webmanifest|robots\\.txt|sitemap\\.xml).*)",
  ],
};
