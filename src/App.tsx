import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  MessageCircle,
  BookOpen,
  Globe2,
  Scale,
  Users,
  ShieldCheck,
  Landmark,
} from "lucide-react";
import { content } from "./content.ts";

type Language = keyof typeof content;
type Copy = (typeof content)[Language];
const ids = [
  "sobre",
  "servicos",
  "depoimentos",
  "atendimento",
  "faq",
  "contato",
];
const icons = [Globe2, Users, Landmark, ShieldCheck, Scale, BookOpen];
const whatsapp = "https://wa.me/351937004025";
const email = "barbarafelipe-67769L@adv.oa.pt";
const directory = "https://advogado.oa.pt/67769L/";
const quotes = [
  [
    "Gabriel Oliveira",
    "pt",
    "Por isso, valorizo muito poder contar com uma profissional atenta, responsável e disponível durante todo o processo.",
  ],
  [
    "Gurpreet Singh",
    "en",
    "Throughout the entire process, she provided regular updates, clear explanations, and consistent support every step of the way.",
  ],
  [
    "Anali Alencar",
    "pt",
    "Fui atendida da melhor forma possível, com tudo sempre muito claro, o que me deixou super tranquila durante cada etapa.",
  ],
];

function Header({
  t,
  lang,
  setLang,
  base,
}: {
  t: Copy;
  lang: Language;
  setLang: (l: Language) => void;
  base: string;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          <span>
            <img alt="" src={base + "assets/barbara-felipe-logo.png"} />
          </span>
          <div>
            Bárbara Felipe<small>{t.role}</small>
          </div>
        </a>
        <button
          ref={toggle}
          aria-label={t.menu}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {t.nav.map((name, i) => (
            <a key={ids[i]} href={"#" + ids[i]} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
        <select
          aria-label={t.language}
          value={lang}
          onChange={(e) => {
            setLang(e.target.value as Language);
            setOpen(false);
          }}
        >
          {Object.keys(content).map((l) => (
            <option key={l} value={l}>
              {l.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}

function Practice({ t }: { t: Copy }) {
  return (
    <section id="servicos" className="wrap">
      <h2>{t.nav[1]}</h2>
      <div className="grid">
        {t.services.map(([title, description], i) => {
          const Icon = icons[i];
          return (
            <article key={title}>
              <Icon aria-hidden />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Questions({ t }: { t: Copy }) {
  return (
    <section id="faq" className="wrap duo">
      <h2>{t.faq}</h2>
      <div>
        {t.questions.map(([q, a], i) => (
          <details key={i}>
            <summary>{q}</summary>
            <p>{a}</p>
            {i === 3 && <a href={directory}>{t.verify} ↗</a>}
          </details>
        ))}
      </div>
    </section>
  );
}

export default function App({ base }: { base: string }) {
  const [lang, setLang] = useState<Language>("pt");
  const t = content[lang];
  useEffect(() => {
    const saved = new URLSearchParams(location.search).get("lang");
    if (saved === "es" || saved === "en") setLang(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = "Bárbara Felipe | " + t.title;
  }, [lang, t]);
  const changeLanguage = (next: Language) => {
    const url = new URL(location.href);
    if (next === "pt") url.searchParams.delete("lang");
    else url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
    setLang(next);
  };
  const booking = whatsapp + "?text=" + encodeURIComponent(t.message);
  return (
    <>
      <a className="skip" href="#inicio">
        {t.skip}
      </a>
      <Header {...{ t, lang, base }} setLang={changeLanguage} />
      <main id="inicio">
        <div className="dark">
          <section className="wrap hero">
            <div>
              <div className="label">Lisboa · Portugal</div>
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
              <div className="actions">
                <a className="button" href={whatsapp}>
                  <MessageCircle />
                  {t.action}
                </a>
                <a href="#servicos">
                  {t.nav[1]}
                  <ArrowDown />
                </a>
              </div>
            </div>
            <figure>
              <img
                src={base + "assets/barbara-felipe.jpg"}
                width="1002"
                height="1600"
                fetchPriority="high"
                alt="Bárbara Felipe"
              />
              <figcaption>
                Bárbara Felipe{" "}
                <a href={directory}>
                  OA 67769L <ArrowUpRight />
                </a>
              </figcaption>
            </figure>
          </section>
        </div>
        <section id="sobre" className="wrap duo">
          <div>
            <div className="label">{t.nav[0]}</div>
            <h2>{t.about}</h2>
          </div>
          <div>
            {t.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a href={directory}>{t.verify} ↗</a>
          </div>
        </section>
        <Practice t={t} />
        <div className="dark">
          <section id="depoimentos" className="wrap">
            <div className="label">{t.nav[2]}</div>
            <h2>{t.quoteTitle}</h2>
            <div className="grid">
              {quotes.map(([name, language, quote]) => (
                <blockquote key={name}>
                  <p lang={language}>“{quote}”</p>
                  <cite>{name}</cite>
                </blockquote>
              ))}
            </div>
          </section>
        </div>
        <section id="atendimento" className="wrap duo">
          <div>
            <div className="label">{t.nav[3]}</div>
            <h2>{t.process}</h2>
            <a className="button" href={booking}>
              {t.book}
              <ArrowUpRight />
            </a>
          </div>
          <ol>
            {t.steps.map(([step, body], i) => (
              <li key={step}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{step}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <Questions t={t} />
      </main>
      <footer id="contato" className="dark">
        <section className="wrap">
          <div className="label">{t.nav[5]}</div>
          <h2>{t.contact}</h2>
          <div className="actions">
            <a className="button" href={booking}>
              <MessageCircle />
              {t.book}
            </a>
            <a href={whatsapp}>+351 937 004 025</a>
            <a href={"mailto:" + email}>{email}</a>
          </div>
          <div className="end">
            <span>Bárbara Felipe · Lisboa, Portugal</span>
            <a href={directory}>OA 67769L ↗</a>
          </div>
        </section>
      </footer>
    </>
  );
}
