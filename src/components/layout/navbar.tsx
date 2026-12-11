"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useBrandTheme } from "@/components/theme/brand-provider";
import { HUMMING_DROPS_NAV, MEDCITY_SMILES_NAV } from "@/types/navigation";
import { handleSamePageHashClick } from "@/lib/scroll-navigation";
import { useAuth } from "@/lib/auth/client";
import { UserNav } from "@/components/layout/user-nav";
import { useSiteTheme } from "@/components/theme/site-theme";
import { Pic } from "@/components/builder/media";
import { cn } from "@/lib/utils";

const focusRing = "rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";

export function Navbar() {
  const { theme } = useBrandTheme();
  const { isSignedIn, isLoaded, user } = useAuth();
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const medcity = theme === "medcity";
  const site = useSiteTheme();
  const nav = medcity ? MEDCITY_SMILES_NAV : { ...HUMMING_DROPS_NAV, navItems: site.menu };

  // No "Subscribe" prompt for someone who already has a pending or active subscription.
  const hideCta = Boolean(isSignedIn && user?.hasOpenSubscription && /subscribe/i.test(nav.primaryCTA.label));

  const closeMenu = () => menu.current?.close();

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  // The menu is phone/tablet only: close it if the window grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && closeMenu();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const logo = (
    <Link href={medcity ? "/medcity-smiles" : "/"} aria-label={`${nav.name} home`} className={cn("flex shrink-0 items-center", focusRing)}>
      {medcity ? (
        <Image src="/images/medcity-smiles-logo.png" alt="MedCity Smiles" width={132} height={64} className="h-14 w-auto object-contain" priority />
      ) : (
        <span className="relative block h-12 w-[88px] sm:h-14 sm:w-[103px]">
          <Pic src={site.logo} alt={site.footerName} sizes="120px" className="object-contain" priority />
        </span>
      )}
    </Link>
  );

  const navLink = (item: { label: string; href: string }) => (
    <Link
      key={item.href}
      href={item.href}
      onClick={(e) => handleSamePageHashClick(e, item.href)}
      aria-current={pathname === item.href ? "page" : undefined}
      className={cn(
        "whitespace-nowrap py-2 text-[15px] font-medium text-ink underline-offset-8 hover:underline hover:decoration-2",
        pathname === item.href && "underline decoration-2",
        focusRing
      )}
    >
      {item.label}
    </Link>
  );

  const cta = !hideCta && (
    <Link href={nav.primaryCTA.href} onClick={closeMenu} className={cn("btn-papaya !min-h-[44px] !px-5", !isLoaded && "invisible")}>
      {medcity ? "Join us" : site.buttonLabel}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto grid h-20 max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-label="Open navigation menu"
            aria-controls="mobile-navigation-drawer"
            className={cn("-ml-2 flex h-11 w-11 items-center justify-center text-ink lg:hidden", focusRing)}
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
          <nav aria-label="Main Navigation" className="hidden items-center gap-8 lg:flex">
            {nav.navItems.slice(0, 3).map(navLink)}
          </nav>
        </div>

        {logo}

        <div className="flex items-center justify-end gap-8">
          <nav aria-label="Secondary Navigation" className="hidden items-center gap-8 lg:flex">
            {nav.navItems.slice(3).map(navLink)}
          </nav>
          {isLoaded &&
            (isSignedIn ? (
              <>
                <Link href="/dashboard" className={cn("hidden text-[15px] font-medium text-ink hover:underline xl:inline", focusRing)}>
                  Dashboard
                </Link>
                <UserNav />
              </>
            ) : (
              <Link href="/login" className={cn("hidden text-[15px] font-medium text-ink hover:underline sm:inline", focusRing)}>
                Sign in
              </Link>
            ))}
          <span className="hidden sm:block">{cta}</span>
        </div>
      </div>

      {/* Full-screen menu. A modal <dialog> traps focus and closes on Escape by itself. */}
      <dialog
        ref={menu}
        id="mobile-navigation-drawer"
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-emerald-800 p-0 text-white"
      >
        <div className="flex h-full flex-col px-6 pb-8 pt-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="flex h-12 w-12 items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Menu links" className="mt-4 flex flex-col">
            {nav.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  closeMenu();
                  handleSamePageHashClick(e, item.href);
                }}
                className="border-b border-white/20 py-4 font-display text-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3">
            {cta}
            <Link
              href={isSignedIn ? "/dashboard" : "/login"}
              onClick={closeMenu}
              className="flex min-h-[48px] items-center justify-center rounded-lg border border-white/50 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isSignedIn ? "My dashboard" : "Sign in"}
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
