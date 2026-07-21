import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, fadeUp, stagger } from "../lib/motion";

const cats = [
  {
    name: "Rações Premium",
    desc: "As melhores marcas para cães e gatos",
    emoji: "🥩",
    from: "from-amber-100",
    to: "to-orange-100",
    accent: "text-brand-600",
  },
  {
    name: "Medicamentos",
    desc: "Linha veterinária completa",
    emoji: "💊",
    from: "from-rose-100",
    to: "to-pink-100",
    accent: "text-rose-600",
  },
  {
    name: "Acessórios",
    desc: "Coleiras, guias, camas e mais",
    emoji: "🦮",
    from: "from-sky-100",
    to: "to-cyan-100",
    accent: "text-ocean-600",
  },
  {
    name: "Brinquedos",
    desc: "Diversão garantida para seu pet",
    emoji: "🎾",
    from: "from-emerald-100",
    to: "to-lime-100",
    accent: "text-grass-600",
  },
  {
    name: "Higiene & Beleza",
    desc: "Shampoos, perfumes e tosadores",
    emoji: "🛁",
    from: "from-violet-100",
    to: "to-fuchsia-100",
    accent: "text-violet-600",
  },
  {
    name: "Para Aves",
    desc: "Rações, gaiolas e suplementos",
    emoji: "🦜",
    from: "from-yellow-100",
    to: "to-amber-100",
    accent: "text-amber-600",
  },
];

export default function Categories() {
  return (
    <section id="categorias" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Categorias"
          title={
            <>
              Encontre tudo o que seu pet <span className="text-gradient">precisa</span>
            </>
          }
          subtitle="Organizamos nosso estoque para que você encontre rapidamente o que precisa, com curadoria das melhores marcas do mercado."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {cats.map((c, i) => (
            <motion.a
              key={c.name}
              variants={fadeUp}
              custom={i}
              href="#produtos"
              className="card-lift group relative overflow-hidden rounded-2xl border border-stone-200/70 bg-white p-6 transition-all hover:border-brand-200 sm:p-7"
            >
              <div
                className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.from} ${c.to} text-3xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
              >
                {c.emoji}
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">{c.desc}</p>
                </div>
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white ${c.accent}`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </div>
              </div>

              {/* Hover gradient overlay */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-brand-200/0 to-brand-300/0 blur-2xl transition-all duration-700 group-hover:from-brand-200/60 group-hover:to-brand-300/40" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 ${center ? "" : ""}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
        {eyebrow}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
        className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
        className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg"
      >
        {subtitle}
      </motion.p>
    </div>
  );
}
