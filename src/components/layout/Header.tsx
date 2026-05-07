import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

type DropItem = { label: string; to: string; hash?: string };

const solutions: DropItem[] = [
  { label: "Order Intelligence Platform", to: "/solutions", hash: "order-intelligence" },
  { label: "AI Exception Detection", to: "/solutions", hash: "ai-exception-detection" },
  { label: "Workflow Automation", to: "/solutions", hash: "workflow-automation" },
  { label: "Manager Alerts System", to: "/solutions", hash: "manager-alerts" },
  { label: "Analytics & Reporting", to: "/solutions", hash: "analytics-reporting" },
];
const product: DropItem[] = [
  { label: "Unified Order Inbox", to: "/product", hash: "order-inbox" },
  { label: "Kitchen Workflow Routing", to: "/product", hash: "workflow-routing" },
  { label: "AI Alerts Engine", to: "/product", hash: "alerts-engine" },
  { label: "Dashboard & Analytics", to: "/product", hash: "analytics-dashboard" },
  { label: "Integrations Layer", to: "/product", hash: "ai-detection" },
];
const integrations: DropItem[] = [
  { label: "POS Systems", to: "/integrations", hash: "pos-systems" },
  { label: "Delivery Platforms", to: "/integrations", hash: "delivery-platforms" },
  { label: "Online Ordering", to: "/integrations", hash: "online-ordering" },
  { label: "QR Ordering", to: "/integrations", hash: "qr-ordering" },
  { label: "Social Channels", to: "/integrations", hash: "social-channels" },
];
const industries: DropItem[] = [
  { label: "Quick Service Restaurants", to: "/industries", hash: "quick-service" },
  { label: "Full-Service Restaurants", to: "/industries", hash: "full-service" },
  { label: "Ghost Kitchens", to: "/industries", hash: "ghost-kitchens" },
  { label: "Catering Businesses", to: "/industries", hash: "catering" },
  { label: "Multi-location Chains", to: "/industries", hash: "multi-location" },
];

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const navigate = useNavigate();

  const goTo = (item: DropItem) => {
    setOpen(null);
    setMobile(false);
    navigate(item.to + (item.hash ? `#${item.hash}` : ""));
    setTimeout(() => {
      if (item.hash) {
        const el = document.getElementById(item.hash);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const NavBtn = ({ name, items, image }: { name: string; items: DropItem[]; image?: string }) => (
    <div
      className="relative"
      onMouseEnter={() => setOpen(name)}
      onMouseLeave={() => setOpen(null)}
    >
      <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground hover:text-brand transition-colors">
        {name} <ChevronDown className="h-4 w-4" />
      </button>
      <AnimatePresence>
        {open === name && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
          >
            <div className="bg-white shadow-2xl rounded-xl border border-border overflow-hidden flex w-[640px]">
              <ul className="p-4 flex-1 space-y-1">
                {items.map((it) => (
                  <li key={it.label}>
                    <button
                      onClick={() => goTo(it)}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-secondary hover:text-brand transition-colors"
                    >
                      {it.label}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="w-64 bg-secondary p-5 flex flex-col justify-between">
                {image ? (
                  <img src={image} alt="" className="rounded-lg h-32 w-full object-cover" />
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {name === "Solutions" &&
                      "Reduce missed orders and improve efficiency with AI-powered workflow control"}
                    {name === "Integrations" && (
                      <span className="inline-block px-3 py-1 rounded-full bg-brand text-brand-foreground text-xs font-semibold">
                        1000+ integrations compatible
                      </span>
                    )}
                    {name === "Industries" && "Tailored AI workflows for every restaurant type"}
                  </p>
                )}
                <Link
                  to="/get-in-touch"
                  onClick={() => setOpen(null)}
                  className="mt-4 inline-flex items-center justify-center rounded-md bg-brand text-brand-foreground px-4 py-2 text-sm font-semibold hover:opacity-90"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-brand flex items-center justify-center text-brand-foreground font-bold">
            Z
          </div>
          <span className="text-lg font-bold tracking-tight">
            Zesto<span className="text-brand">AI</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <NavBtn name="Solutions" items={solutions} />
          <NavBtn
            name="Product"
            items={product}
            image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80"
          />
          <NavBtn name="Integrations" items={integrations} />
          <NavBtn name="Industries" items={industries} />
          <Link
            to="/about"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-brand"
          >
            About Us
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/get-in-touch"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-brand text-brand-foreground px-4 py-2 text-sm font-semibold hover:opacity-90"
          >
            Get in Touch
          </Link>
          <button className="lg:hidden p-2" onClick={() => setMobile(!mobile)}>
            {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="lg:hidden overflow-hidden border-t border-border bg-white"
          >
            <div className="px-4 py-4 space-y-4">
              {[
                { name: "Solutions", items: solutions },
                { name: "Product", items: product },
                { name: "Integrations", items: integrations },
                { name: "Industries", items: industries },
              ].map((g) => (
                <details key={g.name} className="group">
                  <summary className="flex justify-between items-center font-semibold cursor-pointer py-2">
                    {g.name} <ChevronDown className="h-4 w-4" />
                  </summary>
                  <ul className="pl-4 pb-2 space-y-1">
                    {g.items.map((it) => (
                      <li key={it.label}>
                        <button
                          onClick={() => goTo(it)}
                          className="w-full text-left py-1.5 text-sm text-muted-foreground hover:text-brand"
                        >
                          {it.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
              <Link
                to="/about"
                onClick={() => setMobile(false)}
                className="block py-2 font-semibold"
              >
                About Us
              </Link>
              <Link
                to="/get-in-touch"
                onClick={() => setMobile(false)}
                className="block w-full text-center rounded-md bg-brand text-brand-foreground px-4 py-2 font-semibold"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
