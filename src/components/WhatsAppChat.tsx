"use client"

import { useEffect, useState } from "react"
import { waLink } from "@/lib/data"

// Botão fixo na lateral que abre uma janelinha de chat; ao enviar, a conversa continua no WhatsApp.
export default function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [far, setFar] = useState(false)

  // Botão de voltar ao topo aparece depois de rolar um pouco.
  useEffect(() => {
    const on = () => setFar(scrollY > innerHeight * 1.2)
    on()
    addEventListener("scroll", on, { passive: true })
    return () => removeEventListener("scroll", on)
  }, [])

  // Abre sozinho uma vez por visita (só em telas largas: no celular cobriria o conteúdo).
  useEffect(() => {
    if (window.innerWidth < 720) return
    try {
      if (sessionStorage.getItem("wa-seen")) return
    } catch {}
    const id = window.setTimeout(() => {
      setOpen(true)
      try {
        sessionStorage.setItem("wa-seen", "1")
      } catch {}
    }, 5000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [open])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = text.trim() || "Olá! Vi o site da Mega Forma e quero agendar uma aula experimental."
    window.open(waLink(msg), "_blank", "noopener,noreferrer")
    setText("")
    setOpen(false)
  }

  return (
    <div className="wa">
      <button type="button" className={`totop${far ? " show" : ""}`} onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Voltar ao início" tabIndex={far ? 0 : -1}>↑</button>
      {open && (
        <form className="wa-box" onSubmit={send} role="dialog" aria-label="Conversar no WhatsApp">
          <header>
            <span className="wa-av">M</span>
            <div>
              <strong>Academia Mega Forma</strong>
              <small>Responde pelo WhatsApp</small>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
          </header>
          <div className="wa-body">
            <p className="wa-msg">Olá! 👋<br />Quer treinar com a gente? Mande sua mensagem e agende a aula experimental. A conversa continua no WhatsApp.</p>
          </div>
          <div className="wa-in">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={1} placeholder="Escreva sua mensagem..." onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) send(e) }} />
            <button type="submit" aria-label="Enviar no WhatsApp">➤</button>
          </div>
        </form>
      )}
      <button type="button" className="wa-fab" onClick={() => { setOpen(!open); try { sessionStorage.setItem("wa-seen", "1") } catch {} }} aria-label="Abrir conversa no WhatsApp" aria-expanded={open}>
        {open ? "×" : <img src="/whatsapp.svg" alt="" width={28} height={28} />}
      </button>
    </div>
  )
}
