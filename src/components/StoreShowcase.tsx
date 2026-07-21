import { motion } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { EASE, fadeUp, stagger } from "../lib/motion";

export default function StoreShowcase() {
  return (
    <section
      id="loja"
      className="relative overflow-hidden bg-gradient-to-b from-stone-50 to-white py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-1/4 h-96 w-96 rounded-full bg-ocean-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Nossa loja física
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
          >
            Venha nos visitar em{" "}
            <span className="text-gradient">Goianira - GO</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg"
          >
            Mais de 30 anos no mesmo endereço, com amplo estoque, atendimento
            humano e tudo o que seu pet precisa em um só lugar.
          </motion.p>
        </div>

        {/* Gallery */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid grid-cols-12 gap-3 sm:mt-16 sm:gap-4"
        >
          {/* Main storefront image */}
          <motion.div
            variants={fadeUp}
            custom={0}
            className="group relative col-span-12 overflow-hidden rounded-3xl sm:col-span-8"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src="/images/store-fachada-2.jpg"
                alt="Fachada da Agrositios em Goianira - GO"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                <MapPin className="h-3 w-3" />
                Goianira - GO
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Loja Agrositios
              </h3>
              <p className="mt-1 max-w-md text-sm text-stone-200">
                Estrutura completa, fácil acesso e atendimento personalizado.
              </p>
            </div>
          </motion.div>

          {/* Side images */}
          <motion.div
            variants={fadeUp}
            custom={1}
            className="group relative col-span-6 overflow-hidden rounded-3xl sm:col-span-4"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/loja-prateleiras.jpg"
                alt="Prateleiras da Agrositios"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="font-display text-base font-bold text-white">
                Estoque completo
              </div>
              <div className="text-xs text-stone-200">
                + de 1.200 produtos
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={2}
            className="group relative col-span-6 overflow-hidden rounded-3xl sm:col-span-4"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/loja-produtos.jpg"
                alt="Produtos na Agrositios"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="font-display text-base font-bold text-white">
                Linha veterinária
              </div>
              <div className="text-xs text-stone-200">
                Medicamentos e acessórios
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={3}
            className="group relative col-span-6 overflow-hidden rounded-3xl sm:col-span-4"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/produtos-finotrato.jpg"
                alt="Ração Finotrato na Agrositios"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="font-display text-base font-bold text-white">
                Rações premium
              </div>
              <div className="text-xs text-stone-200">
                Melhores marcas
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={4}
            className="group relative col-span-6 overflow-hidden rounded-3xl sm:col-span-4"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src="/images/vacina-pet.jpg"
                alt="Vacinação Agrositios"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="font-display text-base font-bold text-white">
                Saúde do pet
              </div>
              <div className="text-xs text-stone-200">
                Vacinas e orientação
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Store info cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              icon: MapPin,
              title: "Endereço",
              lines: ["Av. principal, Qd. X, Lt. Y", "Centro • Goianira - GO"],
            },
            {
              icon: Phone,
              title: "Telefone",
              lines: ["(62) 3516-1264", "(62) 9820-1164"],
            },
            {
              icon: Clock,
              title: "Horário",
              lines: ["Seg a Sáb: 7h30 às 18h", "Dom: 8h às 12h"],
            },
            {
              icon: MessageCircle,
              title: "WhatsApp",
              lines: ["Atendimento rápido", "Tire dúvidas em minutos"],
            },
          ].map((info, i) => (
            <motion.div
              key={info.title}
              variants={fadeUp}
              custom={i}
              className="card-lift rounded-2xl border border-stone-200/70 bg-white p-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-100 to-brand-50 text-brand-600">
                <info.icon className="h-4.5 w-4.5" strokeWidth={2.5} />
              </div>
              <div className="mt-3 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                {info.title}
              </div>
              <div className="mt-1 space-y-0.5 text-sm font-semibold text-stone-800">
                {info.lines.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="https://wa.me/556298201164?text=Olá! Gostaria de fazer um pedido"
            className="btn-shine group inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition-all hover:shadow-xl sm:text-base"
          >
            <MessageCircle className="h-4 w-4" />
            Falar no WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Agrositios+Goianira+GO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-stone-200 bg-white px-7 py-3.5 text-sm font-bold text-stone-800 transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 sm:text-base"
          >
            <MapPin className="h-4 w-4" />
            Ver no Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
}
