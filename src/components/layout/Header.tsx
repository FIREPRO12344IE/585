import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Menu, Heart, GitCompareArrows } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useFavourites, useCompare } from "@/lib/favourites";

type NavItem = { to: string; label: string; external?: boolean };

const NAV: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "https://ianshammon.co.uk/vehicles/", label: "Vehicles", external: true },
  { to: "https://ianshammon.co.uk/finance", label: "Finance", external: true },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { ids: favs } = useFavourites();
  const { ids: compare } = useCompare();

  const renderNavLink = (item: NavItem, mobile = false) => {
    const cls = mobile
      ? "px-4 py-3 rounded-lg text-base font-medium hover:bg-primary-soft hover:text-primary"
      : "px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary rounded-lg hover:bg-primary-soft transition-colors";
    if (item.external) {
      return (
        <a
          key={item.to}
          href={item.to}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          onClick={() => mobile && setOpen(false)}
        >
          {item.label}
        </a>
      );
    }
    return (
      <Link
        key={item.to}
        to={item.to}
        onClick={() => mobile && setOpen(false)}
        className={cls}
        activeProps={{
          className: mobile ? "bg-primary-soft text-primary" : "text-primary bg-primary-soft",
        }}
        activeOptions={{ exact: item.to === "/" }}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="hidden md:block bg-primary-deep text-primary-foreground text-xs">
        <div className="mx-auto max-w-7xl px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6 opacity-90">
            <span className="flex items-center gap-2">
              <MapPin className="size-3.5" /> 73 Boultham Park Road, Lincoln LN6 7SB
            </span>
            <span className="flex items-center gap-2">
              <Mail className="size-3.5" /> ianshammon@btconnect.com
            </span>
          </div>
          <span className="flex items-center gap-2 font-semibold">
            <Phone className="size-3.5" /> 01522 536 258 · Mon–Sat
          </span>
        </div>
      </div>

      <div className="bg-background/85 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="grid place-items-center size-10 rounded-xl gradient-purple text-primary-foreground font-display font-extrabold shadow-glow">
              IS
            </div>
            <div className="leading-tight">
              <div className="font-display font-extrabold text-lg tracking-tight">Ian Shammon</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Quality used cars · Lincoln
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => renderNavLink(item))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/favourites" className="hidden sm:inline-flex">
              <Button variant="ghost" size="icon" className="relative" aria-label="Favourites">
                <Heart className="size-5" />
                {favs.length > 0 && (
                  <span className="absolute -top-1 -right-1 size-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground grid place-items-center">
                    {favs.length}
                  </span>
                )}
              </Button>
            </Link>
            <Link to="/compare" className="hidden sm:inline-flex">
              <Button variant="ghost" size="icon" className="relative" aria-label="Compare">
                <GitCompareArrows className="size-5" />
                {compare.length > 0 && (
                  <span className="absolute -top-1 -right-1 size-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground grid place-items-center">
                    {compare.length}
                  </span>
                )}
              </Button>
            </Link>
            <a href="tel:01522536258" className="hidden md:inline-flex">
              <Button className="gradient-purple text-primary-foreground shadow-glow font-semibold">
                <Phone className="size-4 mr-1.5" /> 01522 536 258
              </Button>
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" aria-label="Menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col gap-1 mt-8">
                  {NAV.map((item) => renderNavLink(item, true))}
                  <div className="border-t border-border my-4" />
                  <Link
                    to="/favourites"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-lg flex items-center gap-2 hover:bg-primary-soft"
                  >
                    <Heart className="size-4" /> Favourites ({favs.length})
                  </Link>
                  <Link
                    to="/compare"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-lg flex items-center gap-2 hover:bg-primary-soft"
                  >
                    <GitCompareArrows className="size-4" /> Compare ({compare.length})
                  </Link>
                  <a
                    href="tel:01522536258"
                    className="mt-4 px-4 py-3 rounded-lg gradient-purple text-primary-foreground font-semibold flex items-center gap-2"
                  >
                    <Phone className="size-4" /> 01522 536 258
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
