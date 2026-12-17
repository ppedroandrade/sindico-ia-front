"use client"

import { useState } from "react"
import { ArrowRight, CalendarDays, CheckCircle2, RotateCcw } from "lucide-react"
import s from "@/app/home.module.css"

const steps = [
  [
    "Morador",
    "Solicitar reserva",
    "Escolha o horário da festa e envie o pedido para a administração.",
    "Enviar solicitação",
  ],
  [
    "Síndico",
    "Pedido de reserva",
    "A unidade 302 solicitou o salão para 24 pessoas. Capacidade do espaço: 40 pessoas.",
    "Aprovar reserva",
  ],
  [
    "Limpeza",
    "Conferência após o uso",
    "O evento terminou. Confira as mesas, as cadeiras e as chaves do salão.",
    "Concluir conferência",
  ],
  [
    "Histórico",
    "Salão liberado",
    "Reserva aprovada e limpeza registrada. A administração já pode consultar a conferência.",
    "Recomeçar demonstração",
  ],
]

export function ProductTour() {
  const [index, setIndex] = useState(0)
  const [time, setTime] = useState("18h")
  const [role, title, text, action] = steps[index]
  const done = index === steps.length - 1
  return (
    <div className={s.tour}>
      <div className={s.progress}>
        <span>{role}</span>
        <small>
          Etapa {index + 1} de {steps.length}
        </small>
      </div>
      <div className={s.steps} aria-hidden="true">
        {steps.map(([name], i) => (
          <i key={name} data-filled={i <= index} />
        ))}
      </div>
      <div aria-live="polite" key={index} className={s.stepBody}>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className={s.slot}>
        {done ? <CheckCircle2 /> : <CalendarDays />}
        <div>
          <strong>Salão de festas</strong>
          <small>Sábado · {time} às 22h · Apto 302</small>
        </div>
      </div>
      <div className={s.hours}>
        {index === 0 &&
          ["17h", "18h", "19h"].map((hour) => (
            <button key={hour} aria-pressed={time === hour} onClick={() => setTime(hour)}>
              {hour}
            </button>
          ))}
      </div>
      <button
        className={s.action}
        onClick={() => {
          if (done) setTime("18h")
          setIndex(done ? 0 : index + 1)
        }}
      >
        {action}
        {done ? <RotateCcw size={16} /> : <ArrowRight size={16} />}
      </button>
    </div>
  )
}
