import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, MapPin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-brand flex items-center justify-center text-brand-foreground font-bold">
              Z
            </div>
            <span className="text-lg font-bold">
              Zesto<span className="text-brand">AI</span>
            </span>
          </div>
          <p className="text-sm text-white/70">
            Zesto AI – AI-Powered Restaurant Order Management Software in Canada
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Navigate</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/solutions" className="hover:text-brand">Solutions</Link></li>
            <li><Link to="/product" className="hover:text-brand">Product</Link></li>
            <li><Link to="/integrations" className="hover:text-brand">Integrations</Link></li>
            <li><Link to="/industries" className="hover:text-brand">Industries</Link></li>
            <li><Link to="/about" className="hover:text-brand">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin className="h-4 w-4 text-brand shrink-0 mt-0.5" /> 30 Eglinton Ave W #405, Mississauga, ON, Canada, L5R 3E7</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 text-brand shrink-0 mt-0.5" /> zestoai@mail.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Follow</h4>
          <div className="flex gap-3">
            <a href="https://instagram.com" aria-label="Instagram" className="h-9 w-9 rounded-full bg-white/10 hover:bg-brand flex items-center justify-center"><Instagram className="h-4 w-4" /></a>
            <a href="https://facebook.com" aria-label="Facebook" className="h-9 w-9 rounded-full bg-white/10 hover:bg-brand flex items-center justify-center"><Facebook className="h-4 w-4" /></a>
            <a href="https://twitter.com" aria-label="Twitter" className="h-9 w-9 rounded-full bg-white/10 hover:bg-brand flex items-center justify-center"><Twitter className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-xs text-white/50">
          © 2024 Zesto AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
