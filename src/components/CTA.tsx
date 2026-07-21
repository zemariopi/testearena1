import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { EASE } from "../lib/motion";

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-stone-900 via-stone-900 to-brand-900 px-6 py-16 sm:px-12 sm:py-20 lg:px-16"
        >
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-500/40 blur-3xl animate-blob" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-ocean-500/30 blur-3xl animate-blob [animation-delay:-8s]" />
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-[0.05]" />

          {/* Floating paw */}
          <div className="pointer-events-none absolute right-6 top-6 text-7xl opacity-10 sm:right-12 sm:top-12 sm:text-9xl">
            🐾
          </div>

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-300 backdrop-blur">
                <Sparkles className="h-3 w-3" />
                Cuide do seu pet hoje
              </div>
              <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                Faça uma compra, ganhe um{" "}
                <span className="text-gradient">mimo</span> pro seu pet.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
                Compras acima de R$ 150 ganham <strong className="text-white">10% de desconto</strong> e
                um brinde surpresa para o seu companheiro de quatro patas.
                Válido para retirada na loja e delivery em Goianira e região.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="https://wa.me/556298201164?text=Quero%20fazer%20um%20pedido"
                  className="btn-shine group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-brand-500 px-7 py-4 text-sm font-bold text-white shadow-2xl shadow-brand-500/40 transition-all hover:shadow-brand-500/60 sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pedir pelo WhatsApp
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="tel:+556235161264"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur transition-all hover:border-white/40 hover:bg-white/10 sm:text-base"
                >
                  <Phone className="h-4 w-4" />
                  (62) 3516-1264
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <InfoCard
                  icon={MapPin}
                  title="Nossa loja"
                  lines={["Centro de Goianira - GO", "Atendimento presencial"]}
                  highlight
                />
                <InfoCard
                  icon={Phone}
                  title="Atendimento"
                  lines={["Seg a Sáb: 7h30 às 18h", "Dom: 8h às 12h"]}
                />
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-brand-700/10 p-5 backdrop-blur sm:col-span-2 lg:col-span-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-brand-300">
                    Oferta da semana
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-white">
                    10% OFF + Brinde
                  </div>
                  <div className="mt-0.5 text-xs text-stone-300">
                    Em compras acima de R$ 150. Promoção por tempo limitado.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  lines,
  highlight,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  lines: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 backdrop-blur transition-all ${
        highlight
          ? "border-brand-400/30 bg-brand-500/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            highlight
              ? "bg-gradient-to-br from-brand-500 to-brand-700 text-white"
              : "bg-white/10 text-white"
          }`}
        >
          <Icon className="h-4.5 w-4.5" />
        </div>
        <div className="text-[10px] font-bold uppercase tracking-wider text-stone-300">
          {title}
        </div>
      </div>
      <div className="mt-2.5 space-y-0.5 text-sm font-semibold text-white">
        {lines.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  );
}
