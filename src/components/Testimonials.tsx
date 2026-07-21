import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { EASE, fadeUp, stagger } from "../lib/motion";

const testimonials = [
  {
    name: "Mariana Costa",
    role: "Tutora da Luna (Golden)",
    text: "Compro toda a ração da Luna na Agrositios há 3 anos. Atendimento sempre atencioso, preço justo e entrega super rápida. Recomendo de olhos fechados!",
    avatar: "👩🏽",
    rating: 5,
    verified: true,
  },
  {
    name: "Rafael Mendes",
    role: "Tutor do Thor (Shih-tzu)",
    text: "Precisei de um antipulgas urgente e eles resolveram no mesmo dia. Equipe que entende de pets de verdade, dá pra confiar. Hoje o Thor só usa os brinquedos que compro lá.",
    avatar: "👨🏻",
    rating: 5,
    verified: true,
  },
  {
    name: "Júlia Albuquerque",
    role: "Tutora do Mingau (Persa)",
    text: "Loja física completa, com seções bem organizadas e funcionários que tiram dúvidas com paciência. O delivery chegou em 40 min, mais rápido que muito app!",
    avatar: "👩🏻‍🦰",
    rating: 5,
    verified: true,
  },
];

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden bg-stone-900 py-20 text-white sm:py-28"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-ocean-500/20 blur-3xl" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-300 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            Depoimentos
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Quem ama, <span className="text-gradient">indica</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg"
          >
            Mais de 480 avaliações 5 estrelas no Google. Veja o que nossos
            clientes dizem sobre a experiência Agrositios.
          </motion.p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-3"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              custom={i}
              className="card-lift group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-all hover:border-white/20 hover:bg-white/[0.07]"
            >
              <Quote className="absolute -right-2 -top-2 h-20 w-20 text-white/[0.04] transition-all duration-500 group-hover:text-white/[0.08] group-hover:rotate-12" />

              <div className="flex items-center gap-0.5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <p className="mt-5 text-base leading-relaxed text-stone-200">
                "{t.text}"
              </p>

              <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-2xl shadow-lg shadow-brand-500/20">
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    {t.verified && (
                      <CheckCircle2 className="h-3.5 w-3.5 fill-ocean-400 text-stone-900" />
                    )}
                  </div>
                  <div className="text-xs text-stone-400">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Aggregate rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:flex-row sm:justify-center sm:gap-10 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="font-display text-5xl font-extrabold">4.9</div>
            <div>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <div className="mt-1 text-xs text-stone-400">Nota média</div>
            </div>
          </div>
          <div className="hidden h-12 w-px bg-white/10 sm:block" />
          <div className="text-center sm:text-left">
            <div className="font-display text-2xl font-bold">480+</div>
            <div className="text-xs text-stone-400">Avaliações no Google</div>
          </div>
          <div className="hidden h-12 w-px bg-white/10 sm:block" />
          <div className="text-center sm:text-left">
            <div className="font-display text-2xl font-bold">98%</div>
            <div className="text-xs text-stone-400">Recomendariam</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
