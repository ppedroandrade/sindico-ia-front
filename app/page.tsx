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
  Building2,
  BarChart3,
  MessageSquareText,
} from "lucide-react"
import { ProductExplorer, ProfilePreview, PageMotion } from "@/components/showroom"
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
  [
    Building2,
    "Unidades e garagem",
    "Associe moradores e proprietários a cada unidade. Consulte vagas, veículos e pets nos cadastros do condomínio.",
  ],
  [
    BarChart3,
    "Relatórios e auditoria",
    "Confira os valores pagos, pendentes e vencidos. Exporte o resumo em CSV e consulte as ações registradas pela administração.",
  ],
  [
    MessageSquareText,
    "Atendimento direto",
    "O morador escreve para a administração e recebe a resposta no portal. O histórico fica na conversa para consultas futuras.",
  ],
] as const

const questions = [
  [
    "Como funciona a implantação?",
    "Na apresentação, mapeamos unidades, áreas comuns e responsáveis. A implantação assistida começa pelo cadastro do condomínio e pela configuração dos acessos. Antes de convidar todos os moradores, a equipe valida os fluxos com um grupo pequeno.",
  ],
  [
    "O que consigo acompanhar no financeiro?",
    "A administração vê o total lançado, o que foi recebido e os valores em aberto, inclusive os vencidos. Também pode criar cobranças individuais ou em lote e exportar o resumo do condomínio em CSV.",
  ],
  [
    "O que acontece quando duas pessoas querem reservar a mesma área?",
    "Cada espaço aceita uma reserva ativa por dia. Se outra solicitação para a mesma data já estiver pendente ou confirmada, o sistema informa o conflito e o morador pode escolher outro dia.",
  ],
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
    <a className={s.action} href="#painel">
      Explorar demonstração <ArrowDown size={18} />
    </a>
  )
  return (
    <div id="site" className={s.home}>
      <PageMotion />
      <header className={s.header}>
        <div className={s.wrap}>
          <Brand />
          <nav aria-label="Navegação da apresentação">
            <a href="#painel">O sistema</a>
            <a href="#recursos">Recursos</a>
            <a href="#perfis">Perfis</a>
            <a href="#demonstracao">Reservas</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          {salesOnly ? (
            <a className={s.login} href="#painel">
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
              Controle cobranças, aprove reservas e acompanhe chamados sem procurar informações em planilhas e
              grupos de mensagens. Cada morador tem seu próprio acesso.
            </p>
            <div className={s.links}>
              {action}
              <a href={url ? "#painel" : "#recursos"}>
                {url ? "Explorar o painel" : "Ver funcionalidades"} <ArrowDown size={16} />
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
        <ProductExplorer />
        <section className={s.resources} id="recursos">
          <div className={s.wrap}>
            <div className={s.kicker}>
              <i /> Funcionalidades
            </div>
            <h2>
              Da portaria à prestação
              <br />
              de contas.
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
        <ProfilePreview />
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
        <section className={s.onboarding} id="implantacao">
          <div className={s.wrap}>
            <div className={s.kicker}>
              <i />
              Implantação assistida
            </div>
            <h2>Como começar no seu prédio</h2>
            <div className={s.timeline}>
              {[
                [
                  "Conhecemos a rotina",
                  "Na demonstração, conte quantas unidades o prédio tem e quais tarefas tomam mais tempo. Vamos percorrer esses fluxos juntos.",
                ],
                [
                  "Organizamos os cadastros",
                  "Com a administração, mapeamos blocos, unidades e áreas comuns. Definimos quem vai administrar o portal e quem fará as conferências.",
                ],
                [
                  "Testamos com a equipe",
                  "Um grupo inicial percorre reservas, atendimento e cobranças de exemplo. O síndico valida os acessos antes de ampliar o uso.",
                ],
              ].map(([title, body], i) => (
                <article key={title}>
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            {action}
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
              .filter((_, index) => url || index !== questions.length - 1)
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
              <p>Informe o número de unidades e o que você gostaria de ver na apresentação.</p>
            </div>
            {action}
          </div>
        </section>
      </main>
      <footer className={s.wrap}>
        <Brand />
        <span>© {new Date().getFullYear()} Síndico IA</span>
        {salesOnly ? (
          <a href="#painel">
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
