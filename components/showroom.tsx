"use client"

import { useEffect, useState } from "react"
import {
  ArrowRight,
  Bell,
  Check,
  CircleCheck,
  ClipboardList,
  LayoutDashboard,
  Megaphone,
  Package,
  RotateCcw,
  Wallet,
  Wrench,
  Building2,
  CalendarDays,
  ChevronRight,
  MessageCircle,
  Users,
} from "lucide-react"
import s from "@/app/home.module.css"

const areas = [
  {
    title: "Financeiro",
    icon: Wallet,
    heading: "Cobranças do mês",
    intro:
      "Veja o que já entrou e o que precisa de atenção. Lance taxas em lote, confira o extrato e registre o recebimento de cada unidade.",
    metrics: [
      ["Total lançado", "R$ 1.800"],
      ["Recebido", "R$ 600", "R$ 1.200"],
      ["Em aberto", "R$ 1.200", "R$ 600"],
    ],
    rows: [
      ["302", "Cota condominial", "R$ 600", "Pendente", "Pago"],
      ["101", "Cota condominial", "R$ 600", "Pago"],
      ["204", "Cota condominial", "R$ 600", "Vencido"],
    ],
    action: "Simular baixa do 302",
    result: "O saldo mudou. No portal, só o administrador confirma após conferir o extrato.",
  },
  {
    title: "Portaria",
    icon: Package,
    heading: "Encomendas na portaria",
    intro:
      "Saiba para qual apartamento chegou cada volume e quais ainda aguardam retirada. O morador acompanha as entregas da sua unidade.",
    metrics: [
      ["Volumes", "3"],
      ["A retirar", "2", "1"],
      ["Entregues", "1", "2"],
    ],
    rows: [
      ["302", "Caixa pequena", "Hoje, 09h10", "Recebida", "Entregue"],
      ["604", "Envelope", "Hoje, 08h40", "Avisado"],
      ["215", "Caixa média", "Ontem, 17h", "Entregue"],
    ],
    action: "Registrar retirada do 302",
    result: "Retirada registrada. A encomenda do 302 saiu da lista de pendências.",
  },
  {
    title: "Ocorrências",
    icon: Wrench,
    heading: "Chamados dos moradores",
    intro:
      "Acompanhe o problema desde o primeiro relato. Responda ao morador, atualize o andamento e registre quando o chamado foi resolvido.",
    metrics: [
      ["Chamados", "3"],
      ["Em andamento", "1", "0"],
      ["Resolvidos", "1", "2"],
    ],
    rows: [
      ["101", "Luz do corredor", "Bloco A", "Em andamento", "Resolvido"],
      ["302", "Portão da garagem", "Subsolo", "Aberto"],
      ["204", "Torneira do salão", "Térreo", "Resolvido"],
    ],
    action: "Concluir troca da lâmpada",
    result: "O morador do 101 já pode consultar a conclusão pelo portal.",
  },
  {
    title: "Comunicados",
    icon: Megaphone,
    heading: "Mural de avisos",
    intro:
      "Publique avisos para o prédio inteiro ou programe a data de publicação. Destaque urgências e deixe os comunicados disponíveis para consulta.",
    metrics: [
      ["Comunicados", "3"],
      ["Publicados", "2", "3"],
      ["Agendados", "1", "0"],
    ],
    rows: [
      ["01", "Revisão dos elevadores", "Atenção", "Agendado", "Publicado"],
      ["02", "Reunião do conselho", "Evento", "Publicado"],
      ["03", "Coleta seletiva", "Informativo", "Publicado"],
    ],
    action: "Publicar aviso agora",
    result: "O aviso da revisão dos elevadores já aparece no mural dos moradores.",
  },
]
export function ProductExplorer() {
  const [active, setActive] = useState(0)
  const [completed, setCompleted] = useState<number[]>([])
  const area = areas[active]
  const done = completed.includes(active)
  return (
    <section id="painel" className={s.explore}>
      <div className={s.wrap}>
        <div className={s.sectionTop}>
          <div>
            <div className={s.kicker}>
              <i />
              Por dentro do sistema
            </div>
            <h2>
              O que precisa da sua
              <br />
              atenção <em>hoje?</em>
            </h2>
          </div>
          <p>
            Explore as quatro áreas do painel abaixo. Experimente dar baixa em uma cobrança ou concluir um chamado
            e veja como os números mudam.
          </p>
        </div>
        <div className={s.desk}>
          <div className={s.windowBar}>
            <span>
              <Building2 size={18} />
              Residencial Jardim
            </span>
            <span>
              <i /> Dados de exemplo
            </span>
          </div>
          <div className={s.workspace}>
            <div className={s.appRail}>
              <div>
                <LayoutDashboard size={16} /> Painel do síndico
              </div>
              {areas.map(({ title, icon: Icon }, i) => (
                <button key={title} aria-pressed={active === i} onClick={() => setActive(i)}>
                  <Icon size={18} />
                  {title}
                  {completed.includes(i) && <Check size={14} />}
                </button>
              ))}
              <span>
                <b>MC</b> Mariana Costa<small>Administradora</small>
              </span>
            </div>
            <div className={s.screen} key={active}>
              <div className={s.screenHeading}>
                <h3>{area.heading}</h3>
                <Bell size={19} />
              </div>
              <p>{area.intro}</p>
              <div className={s.metrics} aria-live="polite">
                {area.metrics.map(([label, initial, after]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong key={done && after ? after : initial}>{done && after ? after : initial}</strong>
                  </div>
                ))}
              </div>
              <div>
                {area.rows.map(([unit, subject, details, status, next], idx) => (
                  <div className={s.record} key={unit}>
                    <b>{unit}</b>
                    <span>{subject}</span>
                    <small>{details}</small>
                    <span data-status={done && next ? next : status} key={done && idx === 0 ? "done" : "new"}>
                      {done && next ? next : status}
                    </span>
                  </div>
                ))}
              </div>
              <div className={s.apply}>
                <button
                  className={s.action}
                  onClick={() =>
                    setCompleted(done ? completed.filter((i) => i !== active) : [...completed, active])
                  }
                >
                  {done ? (
                    <>
                      <RotateCcw size={15} />
                      Refazer exemplo
                    </>
                  ) : (
                    <>
                      {area.action}
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
                <span role="status">
                  {done ? (
                    <>
                      <CircleCheck size={17} />
                      {area.result}
                    </>
                  ) : (
                    "Simulação interativa · Nenhum dado é enviado."
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const profiles = [
  {
    name: "Morador",
    title: "Autonomia para quem mora.",
    subtitle: "Consulte cobranças, reserve espaços e acompanhe suas solicitações pelo navegador do celular.",
    items: [
      [Package, "Encomenda recebida", "Aguardando retirada na portaria"],
      [CalendarDays, "Salão de festas", "Sábado, às 18h · Confirmada"],
      [MessageCircle, "Resposta da administração", "A manutenção foi agendada."],
    ],
    hello: "Olá, Carlos",
    unit: "Bloco A · Apto 302",
    label: "Meu condomínio",
  },
  {
    name: "Síndico",
    title: "Prioridades claras para quem administra.",
    subtitle:
      "Veja reservas pendentes, chamados e cobranças. Compartilhe os números da gestão com um resumo em CSV.",
    items: [
      [CalendarDays, "Pedido de reserva", "Apto 302 · Salão de festas"],
      [Wrench, "Portão da garagem", "Novo chamado · Bloco A"],
      [Users, "Assembleia ordinária", "Votação aberta"],
    ],
    hello: "Olá, Mariana",
    unit: "Administração",
    label: "Resumo geral",
  },
  {
    name: "Limpeza",
    title: "Uma lista clara depois de cada evento.",
    subtitle:
      "A equipe confere os itens do espaço, registra o que faltou e deixa o histórico disponível para a administração.",
    items: [
      [ClipboardList, "Mesas e cadeiras", "6 mesas · 24 cadeiras"],
      [Check, "Utensílios", "12 copos · 12 pratos"],
      [MessageCircle, "Observações", "Registrar divergências"],
    ],
    hello: "Olá, João",
    unit: "Equipe de limpeza",
    label: "Salão de festas",
  },
] as const

export function ProfilePreview() {
  const [index, setIndex] = useState(0)
  const data = profiles[index]
  return (
    <section className={s.profiles} id="perfis">
      <div className={s.wrap}>
        <div className={s.profileCopy}>
          <div className={s.kicker}>
            <i />
            Perfis de acesso
          </div>
          <h2>
            Um portal para <br />
            cada <em>rotina.</em>
          </h2>
          <div className={s.switcher}>
            {profiles.map((p, i) => (
              <button key={p.name} onClick={() => setIndex(i)} aria-pressed={i === index}>
                {p.name}
              </button>
            ))}
          </div>
          <div key={data.name} aria-live="polite">
            <h3>{data.title}</h3>
            <p>{data.subtitle}</p>
          </div>
          <a className={s.inlineLink} href="#demonstracao">
            Acompanhar uma reserva <ArrowRight size={17} />
          </a>
        </div>
        <div className={s.deviceFrame}>
          <div className={s.device}>
            <div className={s.mobileTop}>
              <span>09:41</span>
              <i />
              <span>•••</span>
            </div>
            <div className={s.phoneContent} key={data.name}>
              <div className={s.welcome}>
                <Bell size={19} />
                <strong>{data.hello}</strong>
                <small>{data.unit}</small>
              </div>
              <strong>{data.label}</strong>
              {data.items.map(([Icon, title, desc]) => (
                <div className={s.feed} key={title}>
                  <span>
                    <Icon size={17} />
                  </span>
                  <div>
                    <b>{title}</b>
                    <small>{desc}</small>
                  </div>
                  <ChevronRight size={13} />
                </div>
              ))}
            </div>
          </div>
          <span className={s.caption}>Prévia ilustrativa</span>
        </div>
      </div>
    </section>
  )
}

export function PageMotion() {
  useEffect(() => {
    const root = document.getElementById("site")
    if (
      !root ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add(s.visible)
            watch.unobserve(entry.target)
          }
      },
      { rootMargin: "0px 0px -30px 0px" },
    )
    const parts = root.querySelectorAll("main > section:not(:first-child) > div, main article, details")
    parts.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add(s.reveal)
        watch.observe(el)
      }
    })
    return () => {
      watch.disconnect()
      parts.forEach((el) => el.classList.remove(s.reveal, s.visible))
    }
  }, [])
  return null
}
