import { motion } from "framer-motion";
import { Check, Sparkles, Truck, MapPin } from "lucide-react";
import { EASE, fadeUp, stagger } from "../lib/motion";
import { SectionHeader } from "./Categories";

const plans = [
  {
    name: "Retire na Loja",
    price: "Grátis",
    desc: "Compre online e retire em 1 hora",
    badge: null,
    accent: "border-stone-200",
    buttonClass: "bg-stone-900 hover:bg-stone-800",
    features: [
      "Retirada em até 1 hora",
      "Estoque garantido na hora",
      "Atendimento presencial",
      "Pagamento na retirada",
    ],
  },
  {
    name: "Delivery Padrão",
    price: "R$ 9,90",
    desc: "Entrega no mesmo dia",
    badge: "Mais escolhido",
    accent: "border-brand-400 ring-4 ring-brand-100",
    buttonClass: "btn-shine bg-gradient-to-r from-brand-500 to-brand-600 hover:shadow-2xl",
    features: [
      "Entrega no mesmo dia",
      "Janela de 4 horas",
      "Rastreamento por WhatsApp",
      "Pagamento online ou na entrega",
    ],
    highlight: true,
  },
  {
    name: "Delivery Express",
    price: "R$ 19,90",
    desc: "Receba em até 60 minutos",
    badge: "Mais rápido",
    accent: "border-ocean-300",
    buttonClass: "bg-gradient-to-r from-ocean-500 to-ocean-700 hover:shadow-2xl",
    features: [
      "Entrega em até 60 min",
      "Para pedidos até 14h",
      "Rota prioritária",
      "Suporte dedicado",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="entrega"
      className="relative overflow-hidden bg-gradient-to-b from-white to-brand-50/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Compras & Entregas"
          title={
            <>
              Você escolhe: <span className="text-gradient">loja ou delivery</span>
            </>
          }
          subtitle="Compre pelo nosso site, WhatsApp ou direto na loja. Você decide como quer receber, com transparência total no frete."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-3"
        >
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              variants={fadeUp}
              custom={i}
              className={`card-lift relative overflow-hidden rounded-3xl border-2 ${p.accent} bg-white p-7 transition-all sm:p-8`}
            >
              {p.badge && (
                <div className="absolute -top-px right-6 inline-flex items-center gap-1.5 rounded-b-xl bg-gradient-to-r from-brand-500 to-brand-700 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                  {p.highlight ? (
                    <Sparkles className="h-3 w-3" />
                  ) : (
                    <Truck className="h-3 w-3" />
                  )}
                  {p.badge}
                </div>
              )}

              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    p.highlight
                      ? "bg-gradient-to-br from-brand-500 to-brand-700 text-white"
                      : "bg-stone-100 text-stone-700"
                  }`}
                >
                  {p.highlight ? (
                    <Truck className="h-5 w-5" />
                  ) : i === 0 ? (
                    <MapPin className="h-5 w-5" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}
                </div>
                <h3 className="font-display text-xl font-extrabold text-stone-900">
                  {p.name}
                </h3>
              </div>

              <p className="mt-2 text-sm text-stone-500">{p.desc}</p>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold text-stone-900 sm:text-5xl">
                  {p.price}
                </span>
                {p.price !== "Grátis" && (
                  <span className="text-sm text-stone-500">/ entrega</span>
                )}
              </div>

              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <div
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        p.highlight
                          ? "bg-brand-100 text-brand-600"
                          : "bg-grass-100 text-grass-600"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </div>
                    <span className="text-stone-700">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all ${p.buttonClass}`}
              >
                Escolher {p.name}
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
          className="mt-8 text-center text-sm text-stone-500"
        >
          ✓ Frete grátis para compras acima de R$ 150 • ✓ Aceitamos Pix, cartão
          e dinheiro
        </motion.p>
      </div>
    </section>
  );
}
