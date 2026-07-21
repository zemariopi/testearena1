import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, PawPrint, Phone } from "lucide-react";

const links = [
  { label: "Início", href: "#hero" },
  { label: "Loja", href: "#loja" },
  { label: "Produtos", href: "#produtos" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-5"
    >
      <div
        className={`flex w-full max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-6 sm:py-3 ${
          scrolled
            ? "glass shadow-[0_8px_32px_-12px_rgba(0,0,0,0.15)]"
            : "bg-white/40 backdrop-blur-md border border-white/40"
        }`}
      >
        <a href="#hero" className="group flex items-center gap-2.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <PawPrint className="h-5 w-5 text-white" strokeWidth={2.5} />
            <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ocean-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-ocean-500" />
            </span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-stone-900 sm:text-xl">
              Agrositios
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-600 sm:text-[11px]">
              Pet & Agro • Goianira-GO
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative rounded-full px-3.5 py-2 text-sm font-medium text-stone-700 transition-colors hover:text-brand-600"
            >
              <span className="relative z-10">{l.label}</span>
              <span className="absolute inset-0 -z-0 scale-90 rounded-full bg-brand-50 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+556235161264"
            className="hidden items-center gap-2 rounded-full bg-stone-900 px-3.5 py-2 text-sm font-semibold text-white transition-all hover:bg-stone-800 sm:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            (62) 3516-1264
          </a>
          <a
            href="https://wa.me/556298201164?text=Olá! Gostaria de fazer um pedido na Agrositios"
            className="btn-shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:shadow-xl hover:shadow-brand-500/40 sm:px-5"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Pedir agora</span>
            <span className="sm:hidden">Pedir</span>
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-50 lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="absolute left-3 right-3 top-20 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xl sm:left-6 sm:right-6 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-stone-700 transition-colors hover:bg-brand-50 hover:text-brand-600"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+556235161264"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3 font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                (62) 3516-1264
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
