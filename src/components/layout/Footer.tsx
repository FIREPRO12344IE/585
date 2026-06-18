import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary-deep text-primary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="grid place-items-center size-10 rounded-xl bg-white/10 backdrop-blur font-display font-extrabold">
              IS
            </div>
            <div>
              <div className="font-display font-extrabold text-xl">Ian Shammon</div>
              <div className="text-[10px] uppercase tracking-[0.18em] opacity-70">
                Family run since 1963
              </div>
            </div>
          </div>
          <p className="text-sm opacity-80 max-w-md leading-relaxed">
            A family-run business selling quality used cars in Lincoln for over 62 years. AA Cars
            Standards approved and committed to honest, transparent service.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="size-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center transition-colors"
            >
              <Facebook className="size-4" />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="size-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center transition-colors"
            >
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-5 opacity-70">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/vehicles" className="opacity-85 hover:opacity-100 hover:text-white">
                All Vehicles
              </Link>
            </li>
            <li>
              <Link to="/finance" className="opacity-85 hover:opacity-100">
                Finance Calculator
              </Link>
            </li>
            <li>
              <Link to="/about" className="opacity-85 hover:opacity-100">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="opacity-85 hover:opacity-100">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/part-exchange" className="opacity-85 hover:opacity-100">
                Part Exchange
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-5 opacity-70">Visit Us</h4>
          <address className="not-italic text-sm space-y-3 opacity-90">
            <div className="flex gap-2">
              <MapPin className="size-4 mt-0.5 shrink-0" />
              <span>
                73 Boultham Park Road
                <br />
                Lincoln, Lincolnshire
                <br />
                LN6 7SB
              </span>
            </div>
            <div className="flex gap-2">
              <Phone className="size-4 mt-0.5 shrink-0" />
              <a href="tel:01522536258">01522 536 258</a>
            </div>
            <div className="flex gap-2">
              <Mail className="size-4 mt-0.5 shrink-0" />
              <a href="mailto:ianshammon@btconnect.com" className="break-all">
                ianshammon@btconnect.com
              </a>
            </div>
            <div className="flex gap-2">
              <Clock className="size-4 mt-0.5 shrink-0" />
              <span>
                Mon–Fri 08:30–16:30
                <br />
                Sat 08:30–14:30
              </span>
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between gap-4 text-xs opacity-70">
          <p>© {new Date().getFullYear()} Ian Shammon Ltd. All rights reserved. FCA registered.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:opacity-100">
              Privacy
            </a>
            <a href="#" className="hover:opacity-100">
              Terms
            </a>
            <a href="#" className="hover:opacity-100">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
