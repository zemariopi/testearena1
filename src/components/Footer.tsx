import { PawPrint, MessageCircle, Mail, MapPin, Phone, Camera, Users } from "lucide-react";

const cols = [
  {
    title: "Loja",
    links: ["Rações", "Medicamentos", "Acessórios", "Brinquedos", "Higiene", "Para Aves"],
  },
  {
    title: "Empresa",
    links: ["Sobre nós", "Nossa história", "Loja física", "Trabalhe conosco", "Blog"],
  },
  {
    title: "Suporte",
    links: ["Central de ajuda", "Como comprar", "Trocas e devoluções", "Política de entrega", "Contato"],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-stone-200/70 bg-stone-50 paw-pattern">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/30">
                <PawPrint className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display text-lg font-extrabold tracking-tight text-stone-900">
                  Agrositios
                </div>
                <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-600">
                  Pet & Agro • Goianira-GO
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-600">
              Há mais de 30 anos cuidando de pets e do agronegócio em
              <strong className="text-stone-900"> Goianira - GO</strong>.
              Tradição, qualidade e atendimento humano.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href="https://wa.me/556298201164"
                className="group flex items-center gap-3 text-sm text-stone-700 transition-colors hover:text-brand-600"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-grass-100 text-grass-600 transition-colors group-hover:bg-grass-500 group-hover:text-white">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                (62) 9820-1164
              </a>
              <a
                href="tel:+556235161264"
                className="group flex items-center gap-3 text-sm text-stone-700 transition-colors hover:text-brand-600"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                (62) 3516-1264
              </a>
              <a
                href="mailto:contato@agrositios.com.br"
                className="group flex items-center gap-3 text-sm text-stone-700 transition-colors hover:text-brand-600"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ocean-100 text-ocean-600 transition-colors group-hover:bg-ocean-500 group-hover:text-white">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                contato@agrositios.com.br
              </a>
              <div className="flex items-center gap-3 text-sm text-stone-700">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                Centro • Goianira - GO
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {[
                { icon: Camera, label: "Instagram" },
                { icon: Users, label: "Facebook" },
                { icon: MessageCircle, label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 transition-all hover:scale-110 hover:border-brand-300 hover:bg-brand-500 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="font-display text-sm font-bold uppercase tracking-wider text-stone-900">
                  {c.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-stone-600 transition-colors hover:text-brand-600"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <div className="font-display text-sm font-bold uppercase tracking-wider text-stone-900">
              Novidades
            </div>
            <p className="mt-4 text-sm text-stone-600">
              Receba ofertas e dicas para seu pet.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex flex-col gap-2"
            >
              <input
                type="email"
                placeholder="Seu email"
                className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              />
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-500/30 transition-all hover:shadow-lg"
              >
                Quero receber
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-stone-200 pt-6 text-xs text-stone-500 sm:flex-row">
          <div>© 2024 Agrositios • Todos os direitos reservados.</div>
          <div className="flex items-center gap-1.5">
            Feito com <span className="text-rose-500">♥</span> para pets
            felizes em Goianira - GO.
          </div>
        </div>
      </div>
    </footer>
  );
}
