import { motion } from "framer-motion";
import {
  Truck,
  ShieldCheck,
  Pill,
  Stethoscope,
  Clock,
  Award,
} from "lucide-react";
import { EASE, fadeUp, stagger } from "../lib/motion";

const features = [
  {
    icon: Truck,
    title: "Delivery rápido",
    desc: "Receba no mesmo dia. Pedidos confirmados até 14h saem no horário.",
    gradient: "from-brand-500 to-brand-700",
    bg: "from-brand-50 to-orange-50",
  },
  {
    icon: ShieldCheck,
    title: "Produtos originais",
    desc: "Trabalhamos direto com as marcas. Nota fiscal em todas as vendas.",
    gradient: "from-grass-500 to-grass-700",
    bg: "from-grass-50 to-emerald-50",
  },
  {
    icon: Pill,
    title: "Linha veterinária",
    desc: "Medicamentos, antipulgas e suplementos com orientação profissional.",
    gradient: "from-ocean-500 to-ocean-700",
    bg: "from-ocean-50 to-cyan-50",
  },
  {
    icon: Stethoscope,
    title: "Atendimento humano",
    desc: "Equipe que entende do assunto. Tire dúvidas e receba sugestões.",
    gradient: "from-violet-500 to-violet-700",
    bg: "from-violet-50 to-fuchsia-50",
  },
  {
    icon: Clock,
    title: "Loja física + online",
    desc: "Compre presencialmente na nossa loja ou peça pelo WhatsApp.",
    gradient: "from-rose-500 to-rose-700",
    bg: "from-rose-50 to-pink-50",
  },
  {
    icon: Award,
    title: "30+ anos de confiança",
    desc: "Tradição que sua família conhece desde 1993. Cuidando de pets.",
    gradient: "from-amber-500 to-amber-700",
    bg: "from-amber-50 to-yellow-50",
  },
];

export default function Features() {
  return (
    <section
      id="beneficios"
      className="mesh-bg paw-pattern relative overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Por que a Agrositios
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
            >
              Mais que uma loja, um{" "}
              <span className="text-gradient">cuidador de pets</span>.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="text-base leading-relaxed text-stone-600 sm:text-lg lg:col-span-5"
          >
            Da ração à orientação veterinária, oferecemos uma experiência
            completa para tutores que tratam seus pets como família.
          </motion.p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              custom={i}
              className="card-lift group relative overflow-hidden rounded-2xl border border-stone-200/70 bg-white p-7 transition-all hover:border-stone-300"
            >
              <div
                className={`absolute inset-0 -z-10 bg-gradient-to-br ${f.bg} opacity-0 transition-opacity duration-500 group-hover:opacity-60`}
              />
              <div
                className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.gradient} text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
              >
                <f.icon className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-lg font-bold text-stone-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
