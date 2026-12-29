import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  Plus,
  Search,
  ArrowDown,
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
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    function update() {
      setSolid(scrollY > 42);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className={solid || open ? "solid" : ""}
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
          <img
            alt={"Bárbara Felipe · " + t.role}
            src={base + "assets/assinatura.png"}
          />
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

const labelsByLanguage = {
  pt: {
    home: "Imigração",
    profile: "Advogada",
    advice: "Consulta",
    from: "Desde 2021 em Portugal",
    years: "anos de advocacia",
    cases: "processos acompanhados",
    search: "Buscar por assunto",
    empty: "Não encontrou o que procura?",
    all: "Ver todas as áreas",
    office: "Lisboa e atendimento online",
    next: "Seguinte",
    back: "Anterior",
    photos: "Fotografias de Lisboa",
    photoNote: "Enquadramento e cor adaptados",
    topic: "Gostaria de falar sobre",
  },
  en: {
    home: "Immigration",
    profile: "Lawyer",
    advice: "Consultation",
    from: "In Portugal since 2021",
    years: "years in practice",
    cases: "cases handled",
    search: "Search by topic",
    empty: "Can’t find what you need?",
    all: "View all practice areas",
    office: "Lisbon and online appointments",
    next: "Next",
    back: "Previous",
    photos: "Lisbon photographs",
    photoNote: "Framing and colour adjusted",
    topic: "I would like to discuss",
  },
  es: {
    home: "Inmigración",
    profile: "Abogada",
    advice: "Consulta",
    from: "En Portugal desde 2021",
    years: "años de abogacía",
    cases: "procesos acompañados",
    search: "Buscar por tema",
    empty: "¿No encuentras lo que buscas?",
    all: "Ver todas las áreas",
    office: "Lisboa y atención en línea",
    next: "Siguiente",
    back: "Anterior",
    photos: "Fotografías de Lisboa",
    photoNote: "Encuadre y color adaptados",
    topic: "Quisiera hablar sobre",
  },
};
type UI = typeof labelsByLanguage.pt;
function Cover({
  t,
  l,
  base,
  booking,
}: {
  t: Copy;
  l: UI;
  base: string;
  booking: string;
}) {
  const [page, go] = useState(0);
  const slides = [
    {
      tab: l.home,
      kicker: "Lisboa, Portugal",
      title: t.title,
      text: t.intro,
      cta: t.action,
      link: whatsapp,
      more: t.nav[1],
      to: "#servicos",
    },
    {
      tab: l.profile,
      kicker: "Bárbara Felipe · OA 67769L",
      title: t.about,
      text: t.bio[1],
      cta: t.nav[0],
      link: "#sobre",
      more: t.verify,
      to: directory,
    },
    {
      tab: l.advice,
      kicker: l.office,
      title: t.process,
      text: t.steps[0][1],
      cta: t.book,
      link: booking,
      more: t.nav[3],
      to: "#atendimento",
    },
  ];
  const active = slides[page];
  return (
    <section className={"cover shot" + page} aria-label="Bárbara Felipe">
      <div className="scenery" aria-hidden>
        <img
          className="alfama"
          src={base + "assets/city.jpg"}
          alt=""
          fetchPriority="high"
        />
        <img
          className="lawyer"
          src={base + "assets/barbara-felipe.jpg"}
          alt=""
        />
        <img className="desk" src={base + "assets/office-020.jpg"} alt="" />
      </div>
      <div className="wrap stage">
        <div className="feature" aria-live="polite">
          <div key={page}>
            <div className="label">{active.kicker}</div>
            {page === 0 ? (
              <h1>
                {t.title.slice(0, -8)}
                <em>Portugal</em>
              </h1>
            ) : (
              <h2>{active.title}</h2>
            )}
            <p>{active.text}</p>
            <div className="actions">
              <a className="button" href={active.link}>
                {active.cta}
                <ArrowUpRight />
              </a>
              <a href={active.to}>
                {active.more}
                {page === 1 ? <ArrowUpRight /> : <ArrowDown />}
              </a>
            </div>
          </div>
        </div>
        <div className="chapters">
          {slides.map((item, i) => (
            <button
              key={item.tab}
              onClick={() => go(i)}
              aria-pressed={i === page}
            >
              <small>0{i + 1}</small>
              {item.tab}
            </button>
          ))}
          <div className="switch">
            <button aria-label={l.back} onClick={() => go((page + 2) % 3)}>
              <ArrowLeft />
            </button>
            <button aria-label={l.next} onClick={() => go((page + 1) % 3)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Practice({ t, l, base }: { t: Copy; l: UI; base: string }) {
  const [query, change] = useState("");
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  const matches = t.services.filter((pair) =>
    normalize(pair.join(" ")).includes(normalize(query)),
  );
  return (
    <section id="servicos" className="wrap">
      <div className="indexHead">
        <h2>{t.nav[1]}</h2>
        <label className="search">
          <Search />
          <input
            type="search"
            value={query}
            onChange={(e) => change(e.target.value)}
            placeholder={l.search}
            aria-label={l.search}
          />
        </label>
      </div>
      <div className="directory">
        <div className="architecture">
          <img alt="" src={base + "assets/arco.jpg"} />
          <span>
            Arco da Rua Augusta
            <br />
            Lisboa
          </span>
        </div>
        <div>
          <dl>
            {matches.map(([area, details]) => (
              <div key={area}>
                <dt>
                  <a
                    href={
                      whatsapp +
                      "?text=" +
                      encodeURIComponent(l.topic + " " + area + ".")
                    }
                    aria-label={area + " · WhatsApp"}
                  >
                    {area}
                    <ArrowUpRight />
                  </a>
                </dt>
                <dd>{details}</dd>
              </div>
            ))}
          </dl>
          {!matches.length && (
            <p role="status">
              {l.empty} <a href="#contato">{t.nav[5]} ↗</a>
            </p>
          )}
          {query && (
            <button className="reset" onClick={() => change("")}>
              {l.all} <X />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function Voices({ t, lang }: { t: Copy; lang: Language }) {
  const [index, show] = useState(0);
  const labels = {
    pt: ["Anterior", "Seguinte"],
    en: ["Previous", "Next"],
    es: ["Anterior", "Siguiente"],
  }[lang];
  return (
    <section id="depoimentos" className="wrap">
      <div className="label">{t.nav[2]}</div>
      <h2>{t.quoteTitle}</h2>
      <div className="voices" aria-live="polite">
        {quotes.map(([name, language, quote], i) => (
          <blockquote key={name} hidden={index !== i}>
            <p lang={language}>“{quote}”</p>
            <cite>{name}</cite>
          </blockquote>
        ))}
      </div>
      <div className="controls">
        <button
          aria-label={labels[0]}
          onClick={() => show((index + quotes.length - 1) % quotes.length)}
        >
          <ArrowLeft />
        </button>
        <span>
          0{index + 1} / 0{quotes.length}
        </span>
        <button
          aria-label={labels[1]}
          onClick={() => show((index + 1) % quotes.length)}
        >
          <ArrowRight />
        </button>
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
            <summary>
              {q}
              <Plus aria-hidden />
            </summary>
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
  const l = labelsByLanguage[lang];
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
    if (location.protocol !== "file:" && location.origin !== "null")
      history.replaceState(null, "", url);
    setLang(next);
  };
  const booking = whatsapp + "?text=" + encodeURIComponent(t.message);
  return (
    <>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute", width: 0, height: 0 }}
      >
        <defs>
          <filter id="signature" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 0 0 0 0"
            />
          </filter>
        </defs>
      </svg>
      <a className="skip" href="#inicio">
        {t.skip}
      </a>
      <Header {...{ t, lang, base }} setLang={changeLanguage} />
      <main id="inicio">
        <Cover {...{ t, l, base, booking }} />
        <section id="sobre" className="wrap profile">
          <div className="photo">
            <div className="portrait">
              <img
                src={base + "assets/barbara-felipe.jpg"}
                alt="Bárbara Felipe"
                width="1002"
                height="1600"
              />
            </div>
            <div className="caption">
              <strong>Bárbara Felipe</strong>
              <a href={directory}>OA 67769L ↗</a>
            </div>
          </div>
          <div className="story">
            <div className="label">
              {l.profile} · {l.from}
            </div>
            <h2>{t.about}</h2>
            {t.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="facts">
              <div>
                <strong>10+</strong>
                {l.years}
              </div>
              <div>
                <strong>{lang === "en" ? "2,000+" : "2.000+"}</strong>
                {l.cases}
              </div>
            </div>
            <a href={directory}>{t.verify} ↗</a>
          </div>
        </section>
        <div className="practice">
          <Practice key={lang} {...{ t, l, base }} />
        </div>
        <div className="dark">
          <Voices t={t} lang={lang} />
        </div>
        <section id="atendimento" className="wrap journey">
          <div>
            <div className="label">{t.nav[3]}</div>
            <h2>{t.process}</h2>
            <a className="button" href={booking}>
              {t.book}
              <ArrowUpRight />
            </a>
          </div>
          <div className="journeyPhoto">
            <img alt="" src={base + "assets/office-020.jpg"} />
          </div>
          <ol>
            {t.steps.map(([step, body], i) => (
              <li key={step}>
                <span>{["I", "II", "III"][i]}</span>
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
        <img className="seal" alt="" src={base + "assets/assinatura.png"} />
        <section className="wrap">
          <div className="label">{t.nav[5]}</div>
          <h2>{t.contact}</h2>
          <div className="actions">
            <a className="button" href={booking}>
              {t.book}
            </a>
            <a href={whatsapp}>+351 937 004 025</a>
            <a href={"mailto:" + email}>{email}</a>
          </div>
          <div className="end">
            <a className="brand" href="#inicio">
              <img alt="Bárbara Felipe" src={base + "assets/assinatura.png"} />
            </a>
            <span>Bárbara Felipe · Lisboa, Portugal</span>
            <a href={directory}>OA 67769L ↗</a>
          </div>
          <details className="credits">
            <summary>
              {l.photos}
              <Plus />
            </summary>
            <a href="https://commons.wikimedia.org/wiki/File:Alfama_from_Miradouro_das_Portas_do_Sol,_Lisbon.jpg">
              Alfama · Sonse
            </a>{" "}
            /{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_do_comer%C3%A7io,_Lisboa.jpg">
              Praça do Comércio · chicadelatele
            </a>{" "}
            ·{" "}
            <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>{" "}
            · {l.photoNote}
          </details>
        </section>
      </footer>
    </>
  );
}
