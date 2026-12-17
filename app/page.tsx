import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  CalendarCheck,
  Check,
  ChevronDown,
  ClipboardCheck,
  DoorOpen,
  MessageCircle,
  MessagesSquare,
  PackageCheck,
  Users,
  Wallet,
  Wrench,
} from "lucide-react"
import { ProductTour } from "@/components/product-tour"
import { appointmentLink } from "@/lib/appointment"
import s from "./home.module.css"

export const metadata: Metadata = {
  title: "Síndico IA | Gestão de condomínios",
  description:
    "Organize cobranças, reservas, portaria, ocorrências e a comunicação com os moradores. Conheça o Síndico IA e agende uma demonstração.",
}

const features = [
  [
    Wallet,
    "Financeiro",
    "Lance cobranças individuais ou em lote, confira recebimentos e acompanhe o que está em aberto.",
  ],
  [
    CalendarCheck,
    "Reservas",
    "Receba pedidos, confira a capacidade do espaço e aprove o uso das áreas comuns sem duplicar datas.",
  ],
  [
    DoorOpen,
    "Portaria",
    "Veja quem vai chegar, registre entradas e saídas e avise o morador quando uma encomenda for recebida.",
  ],
  [
    Wrench,
    "Ocorrências e manutenção",
    "Acompanhe cada chamado com comentários, responsáveis e histórico de atendimento.",
  ],
  [
    MessagesSquare,
    "Avisos e assembleias",
    "Publique comunicados, organize pautas, acompanhe votos e responda aos moradores pelo portal.",
  ],
  [
    ClipboardCheck,
    "Limpeza e conferência",
    "Depois de cada reserva, a equipe confere os itens do ambiente e registra pendências para a administração.",
  ],
] as const

const questions = [
  [
    "Cada morador tem seu próprio acesso?",
    "Sim. Com o acesso criado pela administração, cada morador consulta suas cobranças e reservas, recebe avisos e acompanha os chamados que abriu.",
  ],
  [
    "É preciso instalar um aplicativo?",
    "O portal funciona pelo navegador do computador ou do celular. A equipe de limpeza também acessa sua agenda por ali.",
  ],
  [
    "Como funciona a confirmação de pagamentos?",
    "O administrador confere o extrato bancário e registra a baixa no painel. O portal organiza cobranças e recebimentos, sem movimentar dinheiro.",
  ],
  [
    "O que posso ver na demonstração?",
    "Podemos percorrer um dia do condomínio, desde o pedido de reserva até a conferência do salão, e mostrar o financeiro, a portaria e os relatórios. Usamos dados de exemplo.",
  ],
  [
    "Como recebo uma proposta?",
    "Entre em contato pelo WhatsApp e informe a quantidade de unidades e as principais necessidades do seu condomínio. A apresentação é uma oportunidade para discutir implantação, atendimento e valores.",
  ],
]

function Brand() {
  return (
    <Link className={s.brand} href="/" aria-label="Síndico IA, início">
      <svg width="36" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <path d="M2 33V13L14 7V33M20 33V3L35 10V33" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <path d="M26 15h4m-4 7h4" stroke="currentColor" strokeWidth="3" />
      </svg>
      <span>
        Síndico<span>IA</span>
      </span>
    </Link>
  )
}

export default function Home() {
  const salesOnly = process.env.SALES_ONLY === "true"
  const url = appointmentLink(process.env.NEXT_PUBLIC_WHATSAPP)
  const action = url ? (
    <a className={s.action} href={url} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={20} />
      Agendar pelo WhatsApp
      <ArrowUpRight size={17} />
    </a>
  ) : (
    <a className={s.action} href="#demonstracao">
      Explorar demonstração <ArrowDown size={18} />
    </a>
  )
  return (
    <div className={s.home}>
      <header className={s.header}>
        <div className={s.wrap}>
          <Brand />
          <nav aria-label="Navegação da apresentação">
            <a href="#recursos">Funcionalidades</a>
            <a href="#demonstracao">Como funciona</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          {salesOnly ? (
            <a className={s.login} href="#demonstracao">
              Ver demonstração <ArrowUpRight size={17} />
            </a>
          ) : (
            <Link className={s.login} href="/login">
              Entrar no portal <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
      </header>
      <main>
        <section className={`${s.wrap} ${s.hero}`}>
          <div className={s.copy}>
            <div className={s.kicker}>
              <i /> Gestão condominial
            </div>
            <h1>
              Seu condomínio<span>,</span>
              <br />
              em um só <em>lugar.</em>
            </h1>
            <p>
              Do aviso no mural à prestação de contas, organize a rotina do condomínio e mantenha moradores e
              equipe por dentro de cada atualização.
            </p>
            <div className={s.links}>
              {action}
              <a href={url ? "#demonstracao" : "#recursos"}>
                {url ? "Ver como funciona" : "Ver funcionalidades"} <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className={s.visual}>
            <Image
              src="/condominio.webp"
              alt="Varandas arborizadas de um condomínio residencial ao sol"
              fill
              priority
              unoptimized
            />
            <div className={s.notice}>
              <span>
                <CalendarCheck />
              </span>
              <div>
                <strong>Reserva confirmada</strong>
                <small>Salão de festas · Sábado, 18h</small>
              </div>
            </div>
            <div className={s.parcel}>
              <span>
                <PackageCheck />
              </span>
              <div>
                <strong>Encomenda recebida</strong>
                <small>Portaria · Apto 302</small>
              </div>
              <Check size={17} />
            </div>
          </div>
        </section>
        <section className={s.resources} id="recursos">
          <div className={s.wrap}>
            <div className={s.kicker}>
              <i /> Funcionalidades
            </div>
            <h2>
              O que acontece no prédio
              <br />
              chega ao seu painel.
            </h2>
            <div className={s.grid}>
              {features.map(([Icon, title, body]) => (
                <article key={title}>
                  <Icon strokeWidth={1.65} size={27} />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="demonstracao" className={s.demo}>
          <div className={s.wrap}>
            <div>
              <div className={s.kicker}>
                <i /> Demonstração interativa
              </div>
              <h2>
                Um salão.
                <br />
                Três pontos de vista.
              </h2>
              <p>
                Acompanhe uma reserva do pedido à entrega das chaves. Experimente cada etapa com dados fictícios.
              </p>
              <div className={s.actors}>
                <Users size={19} /> Morador <ArrowRight size={14} /> Síndico <ArrowRight size={14} /> Limpeza
              </div>
            </div>
            <ProductTour />
          </div>
        </section>
        <section id="duvidas" className={`${s.wrap} ${s.faq}`}>
          <div>
            <div className={s.kicker}>
              <i /> Dúvidas frequentes
            </div>
            <h2>Antes de começar</h2>
          </div>
          <div>
            {questions
              .filter((_, index) => url || index !== 4)
              .map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={19} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
          </div>
        </section>
        <section className={s.contact}>
          <div className={s.wrap}>
            <div>
              <BellRing size={24} />
              <h2>
                Vamos conversar sobre
                <br />o seu condomínio?
              </h2>
            </div>
            {action}
          </div>
        </section>
      </main>
      <footer className={s.wrap}>
        <Brand />
        <span>© {new Date().getFullYear()} Síndico IA</span>
        {salesOnly ? (
          <a href="#demonstracao">
            Ver demonstração <ArrowUpRight size={15} />
          </a>
        ) : (
          <Link href="/login">
            Acessar o portal <ArrowUpRight size={15} />
          </Link>
        )}
      </footer>
    </div>
  )
}
