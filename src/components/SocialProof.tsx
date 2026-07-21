import { motion } from "framer-motion";
import { EASE } from "../lib/motion";

const brands = [
  "Premier",
  "Royal Canin",
  "Pedigree",
  "Whiskas",
  "Pro Plan",
  "Gran Plus",
  "VittaMax",
  "Finotrato",
  "Pet Kiss",
  "Frontline",
  "Bravecto",
  "Advocate",
];

export default function SocialProof() {
  return (
    <section className="relative overflow-hidden border-y border-stone-200/70 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center text-xs font-bold uppercase tracking-[0.3em] text-stone-500"
        >
          Trabalhamos com as marcas que você confia
        </motion.p>

        {/* Marquee logos */}
        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
          <div className="flex w-max gap-12 animate-marquee">
            {[...brands, ...brands].map((b, i) => (
              <div
                key={i}
                className="group flex shrink-0 items-center gap-2 text-2xl font-display font-extrabold tracking-tight text-stone-400 transition-colors hover:text-stone-900 sm:text-3xl"
              >
                <span className="h-2 w-2 rounded-full bg-brand-400 opacity-50 transition-opacity group-hover:opacity-100" />
                {b}
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:mt-16 sm:grid-cols-4">
          {[
            { value: "30+", label: "anos de história" },
            { value: "10k+", label: "clientes atendidos" },
            { value: "1.2k+", label: "produtos em loja" },
            { value: "4.9★", label: "avaliação média" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="text-center sm:text-left"
            >
              <div className="font-display text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-medium text-stone-500">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
