import { motion } from "framer-motion";
import { Star, ShoppingCart, Plus, Heart } from "lucide-react";
import { EASE, fadeUp, stagger } from "../lib/motion";
import { SectionHeader } from "./Categories";

const products = [
  {
    name: "Ração Finotrato Cães Adultos",
    brand: "Finotrato",
    weight: "15kg",
    price: "R$ 149,90",
    old: "R$ 179,90",
    emoji: "🐕",
    image: "/images/produtos-finotrato.jpg",
    badge: "Mais vendido",
    badgeColor: "bg-brand-500",
    rating: 4.9,
  },
  {
    name: "Ração VittaMax Premium",
    brand: "VittaMax",
    weight: "15kg",
    price: "R$ 129,90",
    old: null,
    image: "/images/loja-prateleiras.jpg",
    badge: "Premium",
    badgeColor: "bg-amber-500",
    rating: 4.8,
  },
  {
    name: "Pet Kiss Educador 150ml",
    brand: "Kellodrin",
    weight: "150ml",
    price: "R$ 39,90",
    old: "R$ 49,90",
    image: "/images/pet-kiss.jpg",
    badge: "-20%",
    badgeColor: "bg-ocean-500",
    rating: 4.7,
  },
  {
    name: "Ração Thor Cães",
    brand: "Thor Pro",
    weight: "25kg",
    price: "R$ 189,90",
    old: null,
    image: "/images/loja-prateleiras.jpg",
    badge: "Linha Pro",
    badgeColor: "bg-rose-500",
    rating: 4.9,
  },
  {
    name: "Coleira Antipulgas FROST",
    brand: "Frost",
    weight: "Unidade",
    price: "R$ 79,90",
    old: "R$ 99,90",
    image: "/images/loja-produtos.jpg",
    badge: "Aqui tem",
    badgeColor: "bg-violet-500",
    rating: 4.8,
  },
  {
    name: "Ração Finotrato Gatos",
    brand: "Finotrato",
    weight: "10kg",
    price: "R$ 119,90",
    old: null,
    image: "/images/produtos-finotrato.jpg",
    badge: "Gatos",
    badgeColor: "bg-rose-500",
    rating: 4.9,
  },
  {
    name: "Medicamento Veterinário",
    brand: "Diversos",
    weight: "Conforme RX",
    price: "Consulte",
    old: null,
    image: "/images/loja-produtos.jpg",
    badge: "Veterinário",
    badgeColor: "bg-grass-500",
    rating: 5.0,
  },
  {
    name: "Ração para Aves",
    brand: "VittaMax",
    weight: "25kg",
    price: "R$ 89,90",
    old: "R$ 109,90",
    image: "/images/loja-prateleiras.jpg",
    badge: "-18%",
    badgeColor: "bg-teal-500",
    rating: 4.8,
  },
];

export default function Products() {
  return (
    <section
      id="produtos"
      className="relative overflow-hidden bg-gradient-to-b from-stone-50 to-white py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-brand-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-ocean-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Produtos em destaque"
          title={
            <>
              Os <span className="text-gradient">queridinhos</span> da semana
            </>
          }
          subtitle="Selecionamos os produtos mais procurados pelos nossos clientes de Goianira. Compre na loja e retire na hora, ou peça pelo delivery."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-4"
        >
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              variants={fadeUp}
              custom={i}
              className="card-lift group relative overflow-hidden rounded-2xl border border-stone-200/70 bg-white p-4 transition-all hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-500/10 sm:p-5"
            >
              <div className="relative mb-4">
                <div className="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-amber-50 to-orange-50">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div
                  className={`absolute left-2 top-2 rounded-full ${p.badgeColor} px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm`}
                >
                  {p.badge}
                </div>
                <button
                  aria-label="Favoritar"
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-stone-400 opacity-0 shadow-sm backdrop-blur transition-all hover:text-rose-500 group-hover:opacity-100"
                >
                  <Heart className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  {p.brand} • {p.weight}
                </div>
                <h3 className="line-clamp-2 text-sm font-bold leading-snug text-stone-900 sm:text-base">
                  {p.name}
                </h3>
                <div className="flex items-center gap-1 pt-0.5">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-semibold text-stone-700">
                    {p.rating}
                  </span>
                  <span className="text-xs text-stone-400">(120+)</span>
                </div>
              </div>

              <div className="mt-3 flex items-end justify-between gap-2">
                <div>
                  {p.old && (
                    <div className="text-[11px] text-stone-400 line-through">
                      {p.old}
                    </div>
                  )}
                  <div className="font-display text-lg font-extrabold text-stone-900 sm:text-xl">
                    {p.price}
                  </div>
                </div>
                <button
                  aria-label="Adicionar"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-md shadow-brand-500/30 transition-all hover:scale-110 hover:shadow-lg sm:h-10 sm:w-10"
                >
                  <Plus className="h-4 w-4" strokeWidth={3} />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://wa.me/556298201164?text=Olá! Quero ver o catálogo completo"
            className="btn-shine group relative inline-flex items-center gap-2 overflow-hidden rounded-full border-2 border-stone-200 bg-white px-7 py-3.5 text-sm font-bold text-stone-800 transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 sm:text-base"
          >
            <ShoppingCart className="h-4 w-4" />
            Ver catálogo completo
            <span className="ml-1 text-brand-600">+1.200 produtos</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
