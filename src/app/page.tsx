"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import { agenda, reel, dias, faq, fotos, FONE, ENDERECO, horarios, INSTAGRAM, manifesto, modalidades, planos, waLink } from "@/lib/data";

const Scene3D = dynamic(() => import("@/components/Scene3D"), { ssr: false });
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function Home() {
  const [m, setM] = useState(0);
  const [dia, setDia] = useState(0);
  const pin = useRef<HTMLElement>(null);
  const words = useRef<HTMLParagraphElement>(null);
  const mod = modalidades[m];

  useEffect(() => {
    const lenis = new Lenis();
    let id = requestAnimationFrame(function raf(t) { lenis.raf(t); id = requestAnimationFrame(raf); });

    gsap.fromTo(".hero h1 i", { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.2, overwrite: true });

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));

    // Modalidades presas: o scroll dentro da seção escolhe a modalidade ativa.
    // Manifesto: cada palavra acende conforme o texto sobe na tela.
    const onScroll = () => {
      const s = pin.current;
      if (s) {
        const p = clamp(-s.getBoundingClientRect().top / (s.offsetHeight - innerHeight));
        setM(Math.min(modalidades.length - 1, Math.floor(p * modalidades.length)));
      }
      const w = words.current;
      if (w) {
        const p = clamp((innerHeight * 0.85 - w.getBoundingClientRect().top) / (innerHeight * 0.55));
        const ws = w.children;
        for (let i = 0; i < ws.length; i++) (ws[i] as HTMLElement).style.opacity = String(i / ws.length < p ? 1 : 0.14);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(id); lenis.destroy(); io.disconnect(); };
  }, []);

  return (
    <>
      <Scene3D />
      <nav>
        <a href="#top" className="st logo">MEGA FORMA</a>
        <ul className="cd">
          <li><a href="#modalidades">Modalidades</a></li>
          <li><a href="#estrutura">Estrutura</a></li>
          <li><a href="#planos">Planos</a></li>
          <li><a href="#horarios">Horários</a></li>
          <li><a href="#duvidas">Dúvidas</a></li>
        </ul>
        <a className="btn" href={waLink()} target="_blank" rel="noopener">Aula experimental</a>
      </nav>

      <section id="top" className="hero">
        <div id="slot-hero" className="slot-hero" />
        <h1 className="st">
          <span><i>Mais um</i></span>
          <span><i>Treino</i></span>
        </h1>
        <div className="row">
          <div className="meta cd">
            <span>{horarios.semana.split("·")[0]}<b>{horarios.semana.split("·")[1]}</b></span>
            <span>{horarios.fim.split("·")[0]}<b>{horarios.fim.split("·")[1]}</b></span>
          </div>
          <div className="heroR">
            <p>Musculação, funcional e avaliação física em Curimatá, com professor perto de você do primeiro ao último treino.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
              <a className="btn" href={waLink()} target="_blank" rel="noopener">Agendar aula experimental →</a>
              <a className="btn ghost" href="#planos">Ver planos</a>
            </div>
          </div>
        </div>
      </section>

      <section className="reelsec" id="conheca">
        <div className="reelhead rv">
          <p className="cd" style={{ color: "var(--mut)" }}>Conheça por dentro</p>
          <h2 className="st">A Mega Forma em movimento</h2>
        </div>
        <div className="reel">
          {reel.map((v, i) => (
            <video key={v} className={i === 0 ? "first" : ""} src={`/media/${v}.mp4`} poster={`/media/${v}.jpg`} autoPlay muted loop playsInline preload="metadata" aria-label={`Vídeo da academia ${i + 1}`} />
          ))}
        </div>
      </section>

      <section className="manif">
        <p ref={words} className="st">
          {manifesto.split(" ").map((w, i) => <span key={i}>{w} </span>)}
        </p>
      </section>

      <section id="modalidades" ref={pin} className="modpin">
        <div className="sticky">
          <p className="cd lab">Modalidades</p>
          <div className="bigrow st">
            <span className="num" key={"n" + m}>{mod.n}</span>
            <span className="nome" key={"w" + m}>{mod.nome}</span>
          </div>
          <div id="slot-mod" data-k={m} className="slot" />
          <div className="info">
            <b className="st">{mod.titulo}</b>
            <p>{mod.txt}</p>
          </div>
          <ul className="itens cd">{mod.itens.map((i) => <li key={i}>{i}</li>)}</ul>
          <div className="dots cd">{modalidades.map((x, i) => <span key={x.n} className={i === m ? "on" : ""}>{x.n}</span>)}<em>Role para trocar</em></div>
        </div>
      </section>

      <section id="estrutura">
        <h2 className="st sec-h rv">Um salão pensado pra treinar de verdade</h2>
        <div className="estr">
          {fotos.map((f, i) => (
            <div className="ph rv" key={f}><img src={`/media/${f}.jpg`} alt={`Estrutura da academia ${i + 1}`} loading="lazy" /></div>
          ))}
        </div>
        <div className="stats">
          <div className="rv"><div className="st">+ de 4</div><small>modalidades de treino</small></div>
          <div className="rv"><div className="st">Ar-cond.</div><small>salão climatizado</small></div>
          <div className="rv"><div className="st">LED</div><small>ambiente com iluminação própria</small></div>
        </div>
      </section>

      <section id="planos">
        <div id="slot-planos" className="slot-planos" />
        <h2 className="st sec-h rv">Três planos, nenhuma pegadinha</h2>
        <div className="planos">
          {planos.map((p) => (
            <div key={p.nome} className={`card rv ${p.destaque ? "hl" : ""}`}>
              {p.destaque && <span className="tag cd">Mais escolhido</span>}
              <h3 className="st">{p.nome}</h3>
              <div className="pr st"><small>R$ </small>{p.preco}<small>{p.per}</small></div>
              <ul className="cd">{p.itens.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="btn" href={waLink(`Olá! Quero saber do plano ${p.nome} da Mega Forma.`)} target="_blank" rel="noopener">Quero este</a>
            </div>
          ))}
        </div>
        <p className="aviso">Valores a confirmar com a academia.</p>
      </section>

      <section id="horarios" className="hor">
        <div className="rv">
          <h2 className="st big">A grade da semana</h2>
          <p style={{ marginTop: 14 }}>Horários de exemplo, a confirmar com a academia.</p>
          <p style={{ marginTop: 20 }}><a className="btn ghost" href={INSTAGRAM} target="_blank" rel="noopener">@formaacademiamega</a></p>
        </div>
        <div className="rv">
          <div className="tabs cd">{dias.map((d, i) => <button key={d} className={i === dia ? "on" : ""} onClick={() => setDia(i)}>{d}</button>)}</div>
          <ul className="agenda">
            {agenda[dia].map((a) => (
              <li key={a.h}><span className="st h">{a.h}</span><span><b className="cd">{a.n}</b><small>{a.p}</small></span><em className="cd">{a.d}</em></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="eq">
        <div className="imgs rv"><img src="/media/f0.jpg" alt="Equipe da Mega Forma" loading="lazy" /><img src="/media/f1.jpg" alt="Professores da Mega Forma" loading="lazy" /></div>
        <div className="rv">
          <h2 className="st big" style={{ marginBottom: 20 }}>Quem treina aqui, fica</h2>
          <blockquote>Aqui ninguém treina sozinho. Equipe presente, treino com orientação e resultado que você mede.</blockquote>
          <p style={{ marginTop: 24 }}><a className="btn" href={waLink()} target="_blank" rel="noopener">Falar no WhatsApp →</a></p>
        </div>
      </section>

      <section id="duvidas" className="faq">
        <h2 className="st sec-h rv" style={{ marginBottom: 0 }}>Antes de vir</h2>
        <div>
          {faq.map((f) => (
            <details key={f.q} className="rv"><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>

      <footer>
        <div className="cols cd">
          <div><h4>Endereço</h4><p>{ENDERECO}</p></div>
          <div><h4>Horário</h4><p>{horarios.semana}</p><p>{horarios.fim}</p></div>
          <div><h4>Fale com a gente</h4><p>WhatsApp {FONE}</p><p>Instagram @formaacademiamega</p></div>
          <div><h4>Na página</h4><p><a href="#modalidades">Modalidades</a></p><p><a href="#planos">Planos</a></p><p><a href="#duvidas">Dúvidas</a></p></div>
        </div>
        <div className="giantwrap">
          <div className="giant st">MEGA</div>
          <div id="slot-foot" className="slot-foot" />
        </div>
        <small>© 2026 Academia Mega Forma — Curimatá, PI</small>
      </footer>

      <a className="btn wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chamar no WhatsApp">WhatsApp</a>
    </>
  );
}
