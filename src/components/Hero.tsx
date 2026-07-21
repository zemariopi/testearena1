import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  Heart,
  Star,
  MapPin,
} from "lucide-react";
import { EASE, fadeUp } from "../lib/motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="mesh-bg relative overflow-hidden pt-28 sm:pt-36 lg:pt-40"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-brand-300/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-ocean-300/30 blur-3xl animate-blob [animation-delay:-6s]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-grass-500/15 blur-3xl animate-blob [animation-delay:-12s]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        {/* Left content */}
        <div className="lg:col-span-7">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            <MapPin className="h-3 w-3" /> Goianira - GO • Entrega rápida
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Tudo o que seu pet ama,{" "}
            <span className="relative inline-block">
              <span className="text-gradient">entregue na sua porta</span>
              <svg
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8 Q 75 2, 150 6 T 298 6"
                  stroke="#ff5722"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 600,
                    strokeDashoffset: 0,
                    animation: "draw-stroke 1.6s ease-out forwards",
                  }}
                />
              </svg>
            </span>
            .
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg"
          >
            Há mais de 30 anos em <strong className="text-stone-900">Goianira - GO</strong>,
            a Agrositios oferece rações premium, medicamentos veterinários,
            brinquedos e acessórios para cães, gatos e aves. Compre na loja ou
            receba tudo no conforto da sua casa.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="https://wa.me/556298201164?text=Olá! Gostaria de fazer um pedido"
              className="btn-shine group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 via-brand-600 to-brand-500 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-brand-500/30 transition-all hover:shadow-2xl hover:shadow-brand-500/50 sm:text-base"
            >
              <Sparkles className="h-4 w-4" />
              Pedir pelo WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#produtos"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-stone-200 bg-white px-7 py-4 text-sm font-semibold text-stone-800 transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 sm:text-base"
            >
              <Truck className="h-4 w-4" />
              Ver produtos
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-stone-200/70 pt-6"
          >
            {[
              { icon: ShieldCheck, label: "Produtos", sub: "originais" },
              { icon: Truck, label: "Entrega", sub: "em Goianira e região" },
              { icon: Heart, label: "+ de 10 mil", sub: "pets atendidos" },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-brand-50 text-brand-600">
                  <b.icon className="h-4 w-4" strokeWidth={2.5} />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-bold text-stone-900">{b.label}</div>
                  <div className="text-xs text-stone-500">{b.sub}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="relative lg:col-span-5"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Bottom trust bar */}
      <div className="relative border-y border-stone-200/70 bg-white/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 overflow-hidden px-4 py-5 sm:px-6">
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <div className="flex -space-x-2">
              {["🐕", "🐈", "🐦", "🐾"].map((e, i) => (
                <div
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-brand-100 to-ocean-100 text-base shadow-sm"
                >
                  {e}
                </div>
              ))}
            </div>
            <span className="text-xs font-medium text-stone-600">
              +1.200 pets felizes
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-amber-400 text-amber-400"
                strokeWidth={1.5}
              />
            ))}
            <span className="ml-2 text-sm font-semibold text-stone-900">4.9/5</span>
            <span className="hidden text-xs text-stone-500 sm:inline">
              • 480+ avaliações
            </span>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-grass-50 px-3 py-1.5 text-xs font-semibold text-grass-700 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-grass-500 animate-pulse" />
            Desde 1993
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
      {/* Background store image */}
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] shadow-2xl shadow-brand-500/20">
        <img
          src="/images/store-fachada.jpg"
          alt="Loja Agrositios em Goianira - GO"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent" />
      </div>

      {/* Floating product cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute left-4 top-6 z-20 w-44 rounded-2xl bg-white p-3 shadow-xl shadow-stone-900/20 animate-float-slow sm:left-8 sm:top-10 sm:w-52"
      >
        <div className="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-amber-50 to-orange-50">
          <img
            src="/images/produtos-finotrato.jpg"
            alt="Ração Finotrato"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-2.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
            Mais vendido
          </div>
          <div className="text-sm font-bold text-stone-900">Ração Finotrato</div>
          <div className="mt-1 flex items-center justify-between">
            <div className="text-sm font-extrabold text-stone-900">R$ 89,90</div>
            <div className="flex items-center gap-0.5 text-amber-500">
              <Star className="h-3 w-3 fill-current" />
              <span className="text-[11px] font-bold text-stone-700">4.9</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute right-4 top-20 z-20 w-40 rounded-2xl bg-white p-3 shadow-xl shadow-stone-900/20 animate-float-medium sm:right-8 sm:top-28 sm:w-44"
        style={{ animationDelay: "-2s" }}
      >
        <div className="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-sky-50 to-cyan-50">
          <img
            src="/images/pet-kiss.jpg"
            alt="Pet Kiss Educador"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-2.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-ocean-600">
            Novidade
          </div>
          <div className="text-sm font-bold text-stone-900">Pet Kiss 150ml</div>
          <div className="mt-1 text-sm font-extrabold text-stone-900">R$ 39,90</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="absolute bottom-6 left-6 z-20 w-44 rounded-2xl bg-white p-3 shadow-xl shadow-stone-900/20 animate-float-slower sm:bottom-10 sm:left-10 sm:w-52"
        style={{ animationDelay: "-4s" }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 text-2xl">
            🦴
          </div>
          <div className="flex-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600">
              Oferta
            </div>
            <div className="text-sm font-bold text-stone-900 leading-tight">
              Brinquedos -20%
            </div>
            <div className="mt-0.5 text-xs font-semibold text-grass-600">
              Frete grátis*
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating notification card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute -right-2 bottom-32 z-30 hidden items-center gap-2.5 rounded-2xl border border-white/60 bg-white/95 px-3 py-2 shadow-xl backdrop-blur md:flex"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-grass-100 text-grass-600">
          <Truck className="h-4 w-4" strokeWidth={2.5} />
        </div>
        <div className="leading-tight">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-grass-700">
            Saiu para entrega
          </div>
          <div className="text-xs font-bold text-stone-900">Chega em 25 min</div>
        </div>
      </motion.div>

      {/* Brand label on image */}
      <div className="absolute bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur">
        <div className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-brand-500 to-brand-700">
          <span className="text-[10px]">🐾</span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-700">
          Agrositios • Goianira
        </span>
      </div>
    </div>
  );
}
