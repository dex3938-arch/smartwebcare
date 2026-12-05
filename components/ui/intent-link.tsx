"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

/*
  Drop-in replacement for next/link that prefetches on intent, not on sight.
  Default Next.js links download every linked page as soon as the link scrolls into
  view — with menus, footers and maps that's 40+ background requests per page, which
  competes with the visitor's taps on a phone. This link starts loading the page when
  the visitor points at it, focuses it or touches it, so navigation still feels instant.
*/
type Props = ComponentProps<typeof NextLink>;

export default function Link({ href, prefetch, onMouseEnter, onFocus, onTouchStart, ...rest }: Props) {
  const router = useRouter();
  const warm = () => {
    if (prefetch === false) return;
    const url = typeof href === "string" ? href : href.pathname ?? "";
    if (url.startsWith("/") && !url.startsWith("//")) router.prefetch(url);
  };
  return (
    <NextLink
      href={href}
      prefetch={false}
      onMouseEnter={(e) => {
        warm();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        warm();
        onTouchStart?.(e);
      }}
      {...rest}
    />
  );
}
