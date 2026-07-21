import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle } from "lucide-react";
import { EASE } from "../lib/motion";
import { SectionHeader } from "./Categories";

const faqs = [
  {
    q: "Onde fica a loja da Agrositios?",
    a: "Nossa loja está localizada em Goianira - GO, no centro da cidade. Atendemos clientes de Goianira, Goiânia, Trindade, Inhumas, Nerópolis e toda a região metropolitana.",
  },
  {
    q: "Como funciona o delivery em Goianira?",
    a: "Você pode fazer seu pedido pelo nosso WhatsApp (62) 9820-1164 ou pelo site. Após a confirmação, sua compra é separada e enviada no mesmo dia. Pedidos confirmados até as 14h têm entrega expressa em até 60 minutos em Goianira e região próxima.",
  },
  {
    q: "Vocês entregam para Goiânia e outras cidades?",
    a: "Sim! Atendemos Goiânia e toda a região metropolitana. O prazo e o valor do frete são informados no momento do pedido. Compras acima de R$ 150 têm frete grátis para Goianira e bairros próximos de Goiânia.",
  },
  {
    q: "Os medicamentos precisam de receita?",
    a: "Sim, medicamentos veterinários que exigem receita só são vendidos com apresentação do documento do veterinário (CRMV). Para antipulgas, vermífugos e suplementos de venda livre, não há necessidade.",
  },
  {
    q: "Vocês têm orientação veterinária?",
    a: "Contamos com uma equipe de atendentes treinados para tirar dúvidas sobre alimentação, higiene, uso correto de medicamentos e cuidados gerais. Para consultas e exames, recomendamos clínicas parceiras da região — podemos indicar.",
  },
  {
    q: "Posso devolver um produto se meu pet não gostar?",
    a: "Sim! Você tem até 7 dias para trocar ou devolver produtos lacrados com a nota fiscal. Para rações abertas, analisamos caso a caso. Nosso objetivo é que você e seu pet fiquem satisfeitos.",
  },
  {
    q: "Quais formas de pagamento vocês aceitam?",
    a: "Aceitamos dinheiro, Pix, cartão de débito e crédito (parcelamos em até 3x sem juros). Para delivery, o pagamento pode ser feito online ou na entrega.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Perguntas frequentes"
          title={
            <>
              Dúvidas? A gente <span className="text-gradient">esclarece</span>.
            </>
          }
          subtitle="Reunimos as perguntas mais comuns dos nossos clientes. Não achou? Chama no WhatsApp."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
              className={`overflow-hidden rounded-2xl border transition-all ${
                open === i
                  ? "border-brand-200 bg-brand-50/40 shadow-lg shadow-brand-500/5"
                  : "border-stone-200 bg-white hover:border-stone-300"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <span className="font-display text-base font-bold text-stone-900 sm:text-lg">
                  {f.q}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    open === i
                      ? "bg-brand-500 text-white rotate-180"
                      : "bg-stone-100 text-stone-700"
                  }`}
                >
                  {open === i ? (
                    <Minus className="h-4 w-4" strokeWidth={3} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={3} />
                  )}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm leading-relaxed text-stone-600 sm:px-6 sm:pb-6 sm:text-base">
                      {f.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50/50 p-6 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-grass-500 to-grass-700 text-white shadow-lg shadow-grass-500/30">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base font-bold text-stone-900">
                Ainda tem dúvidas?
              </div>
              <div className="text-sm text-stone-500">
                Fale agora com um atendente no WhatsApp
              </div>
            </div>
          </div>
          <a
            href="https://wa.me/556298201164"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-grass-500 to-grass-700 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-grass-500/30 transition-all hover:shadow-xl"
          >
            <MessageCircle className="h-4 w-4" />
            Abrir WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
