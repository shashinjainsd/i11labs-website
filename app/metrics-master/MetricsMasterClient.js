"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./styles.module.css";

/* Banner photo lives in /public/images/metrics-master/ */
const HERO_IMG = "/images/home/metrics-master-hero.webp";
const STEP_MS = 4500; // how long each "Chaos to Clarity" step stays active

/* ---------------- icons (line icons, drawn in when they scroll in) ---------------- */

const ICONS = {
  shield: (
    <>
      <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  snowflake: <path d="M12 3v18M4 7.5l16 9M20 7.5 4 16.5M9.5 4.5 12 6.5l2.5-2M9.5 19.5l2.5-2 2.5 2" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  trace: (
    <>
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M7 6h6a3 3 0 0 1 0 6h-2a3 3 0 0 0 0 6h6" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3" />
    </>
  ),
  approve: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  copy: (
    <>
      <rect x="4" y="4" width="11" height="11" rx="1.5" />
      <rect x="9" y="9" width="11" height="11" rx="1.5" />
    </>
  ),
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6Z" />,
  file: (
    <>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M9 12h6M9 16h6M9 8h3" />
    </>
  ),
  yes: <path d="m6 12 4 4 8-9" />,
  no: <path d="M6 6l12 12M18 6 6 18" />,
};

function Icon({ name }) {
  return (
    <svg className={styles.ic} viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/* ---------------- content ---------------- */

const platformTicks = [
  "It helps organizations register, manage, and govern business metrics.",
  "Built directly on Snowflake. No data movement. No external compute.",
  "Every metric becomes trusted, traceable, and secure.",
];

const platformCards = [
  { icon: "shield", title: "Governance-First", desc: "Built for trust" },
  { icon: "snowflake", title: "Snowflake Native", desc: "Zero data movement" },
  { icon: "lock", title: "Enterprise Security", desc: "Row-level control" },
  { icon: "trace", title: "Full Traceability", desc: "Complete audit trail" },
];

const layers = [
  { title: "Presentation Layer", items: ["Streamlit UI", "AI Assistants", "Slack", "Microsoft Teams"] },
  { title: "Governance Engine", items: ["Rule Engine", "Duplicate Detection", "Approval Workflows", "Audit Logs"] },
  { title: "Snowflake Data Layer", items: ["Metric Registry", "Stored Procedures", "Row-Level Security", "Column Masking"], base: true },
];

const pledge = ["100% Snowflake native.", "No ETL.", "No data movement.", "Your data stays secure."];

const capabilities = [
  { icon: "database", title: "Centralized Registry", desc: "Single source of truth with version control & lineage" },
  { icon: "approve", title: "Approval Workflows", desc: "Committee-based review with risk scoring" },
  { icon: "copy", title: "Duplicate Detection", desc: "ML-powered similarity analysis before creation" },
  { icon: "lock", title: "Enterprise Security", desc: "User-authenticated queries respect row-level security" },
  { icon: "bolt", title: "AI-Native Design", desc: "Built for Claude, Slack, and Teams integration" },
  { icon: "file", title: "Complete Audit Trail", desc: "Every execution logged with full traceability" },
];

const steps = [
  { title: "Centralize", icon: "database", points: ["Import from Tableau, Looker, SQL, spreadsheets", "Auto duplicate detection", "Cross-team collaboration"] },
  { title: "Govern", icon: "approve", points: ["Committee approvals", "Risk-based dual sign-offs", "Version history + rollback"] },
  { title: "Activate", icon: "bolt", points: ["Claude, Slack, Teams integration", "Natural language queries", "Audit trail + lineage"] },
];

/* yes = MetricsMaster-style check, partial = outlined check, no = cross */
const compareCols = ["Traditional Semantic Layers", "Legacy BI Tools", "MetricsMaster"];
const compareRows = [
  ["Approval Workflows", "no", "no", "yes"],
  ["Duplicate Detection", "no", "no", "yes"],
  ["Audit Trail", "no", "partial", "yes"],
  ["AI-Native Design", "no", "no", "yes"],
  ["User-Level Security", "no", "partial", "yes"],
  ["Natural Language Queries", "no", "no", "yes"],
];

const phases = [
  { phase: "Phase 1", dur: "6 weeks", title: "Pilot", points: ["Start with a small team", "20–30 critical metrics", "Deploy AI integrations"] },
  { phase: "Phase 2", dur: "6 weeks", title: "Expand", points: ["Roll out to departments", "Remove duplicate metrics", "Standardize definitions"] },
  { phase: "Phase 3", dur: "Ongoing", title: "Optimize", points: ["Add compliance templates", "Scale to thousands of users", "Continuous improvement"] },
];

/* ---------------- motion helpers ---------------- */

/* scroll-in animation: type = up | side | words | wipe; i = position in a group (staggers the delay) */
const reveal = (type, delay = 0) => ({ "data-a": type, style: { "--d": `${delay}s` } });

/* a heading whose words rise in one by one, line after line */
function Words({ lines, as: Tag = "h2", className = "" }) {
  let k = 0;
  return (
    <Tag className={className} data-a="words">
      {lines.map((line, li) => (
        <React.Fragment key={line}>
          {li > 0 && <br />}
          {line.split(" ").map((w, wi) => {
            const d = li * 0.12 + k++ * 0.018;
            return (
              <React.Fragment key={`${w}-${wi}`}>
                {wi > 0 && " "}
                <span className={styles.w}>
                  <span style={{ "--d": `${d}s` }}>{w}</span>
                </span>
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
    </Tag>
  );
}

function SectionHead({ eyebrow, lines, lead }) {
  return (
    <header className={styles.head}>
      {eyebrow && (
        <p className={styles.eyebrow} {...reveal("up")}>
          {eyebrow}
        </p>
      )}
      <Words lines={lines} className={styles.rule} />
      {lead && (
        <p className={styles.lead} {...reveal("up", 0.25)}>
          {lead}
        </p>
      )}
    </header>
  );
}

/* ---------------- "From Chaos to Clarity" auto-advancing steps ---------------- */

function Journey() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);
  const ref = useRef(null);
  const tabsRef = useRef([]);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // each step runs in turn, forever; clicking a step jumps there and the loop carries on
  useEffect(() => {
    if (!visible || still) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, visible, still]);

  const onKey = (e, k) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const n = (k + dir + steps.length) % steps.length;
    setActive(n);
    tabsRef.current[n]?.focus();
  };

  return (
    <div className={`${styles.journey} ${visible && !still ? styles.auto : ""}`} ref={ref} {...reveal("up")}>
      <div>
        <ol role="tablist" aria-orientation="vertical" aria-label="From Chaos to Clarity in Three Steps">
          {steps.map((s, k) => (
            <li key={s.title} {...reveal("side", 0.2 + k * 0.08)}>
              <button
                type="button"
                role="tab"
                id={`mm-st-t${k}`}
                aria-controls={`mm-st-p${k}`}
                aria-selected={k === active}
                tabIndex={k === active ? 0 : -1}
                ref={(el) => (tabsRef.current[k] = el)}
                onClick={() => setActive(k)}
                onKeyDown={(e) => onKey(e, k)}
              >
                <span className={styles.num}>{String(k + 1).padStart(2, "0")}</span>
                <span>
                  <b>{s.title}</b>
                </span>
                {k === active && <span key={`p-${active}`} className={styles.stepProgress} style={{ "--ms": `${STEP_MS}ms` }} />}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.stage}>
        {steps.map((s, k) => (
          <div
            key={s.title}
            className={`${styles.slide} ${k === active ? styles.slideOn : ""}`}
            role="tabpanel"
            id={`mm-st-p${k}`}
            aria-labelledby={`mm-st-t${k}`}
            aria-hidden={k !== active}
          >
            <div className={styles.stepCard}>
              <span className={styles.ghostNum} aria-hidden="true">
                {String(k + 1).padStart(2, "0")}
              </span>
              <div className={styles.chip}>
                <Icon name={s.icon} />
              </div>
              <h4>{s.title}</h4>
              <ul className={styles.ticks}>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Mark({ type }) {
  if (type === "no")
    return (
      <span className={styles.none} role="img" aria-label="No">
        <Icon name="no" />
      </span>
    );
  return (
    <span className={`${styles.yes} ${type === "partial" ? styles.altYes : ""}`} role="img" aria-label="Yes">
      <Icon name="yes" />
    </span>
  );
}

/* ---------------- page ---------------- */

export default function MetricsMasterClient() {
  const pageRef = useRef(null);
  const photoRef = useRef(null);
  const [anim, setAnim] = useState(false);

  // scroll motion: each element plays once as it arrives
  useEffect(() => {
    const root = pageRef.current;
    if (!root || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    // lets each icon line draw itself in
    root.querySelectorAll(`.${styles.ic} *`).forEach((el) => el.setAttribute("pathLength", "1"));
    setAnim(true);

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          e.target.dataset.in = "true";
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );
    root.querySelectorAll("[data-a]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // slow drift on the banner photo while the banner is on screen
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let queued = false;
    const move = () => {
      queued = false;
      if (photoRef.current && window.scrollY < window.innerHeight) {
        photoRef.current.style.transform = `translateY(${window.scrollY * 0.18}px)`;
      }
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(move);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`${styles.page} ${anim ? styles.anim : ""}`} ref={pageRef}>
      {/* BANNER */}
      <div className={styles.banner} id="top">
        <div className={styles.bannerPhoto} ref={photoRef}>
          <Image src={HERO_IMG} alt="" fill priority sizes="100vw" className={styles.bannerImg} />
        </div>
        <div className={styles.bannerCopy}>
          <h1>MetricsMaster</h1>
          <p>Trusted Metrics for the AI Era</p>
        </div>
      </div>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={styles.wrap}>
          <p className={styles.ruleText} {...reveal("up")}>
            An enterprise metrics governance platform built natively on Snowflake. Define, manage, and securely access
            trusted business metrics from a single source.
          </p>
        </div>
      </section>

      {/* THE PLATFORM */}
      <section id="platform" className={styles.alt}>
        <div className={`${styles.wrap} ${styles.grid57} ${styles.meet}`}>
          <div>
            <SectionHead eyebrow="The Platform" lines={["Meet MetricsMaster"]} lead="MetricsMaster is a governance-first metrics platform." />
            <ul className={styles.ticks}>
              {platformTicks.map((t, i) => (
                <li key={t} {...reveal("side", 0.2 + i * 0.07)}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.minis}>
            {platformCards.map((c, i) => (
              <article className={styles.mini} key={c.title} {...reveal("up", (i % 2) * 0.08)}>
                <div className={styles.chip}>
                  <Icon name={c.icon} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section id="architecture">
        <div className={styles.wrap}>
          <SectionHead eyebrow="Architecture" lines={["Platform Architecture"]} />
          <div className={styles.arch}>
            {layers.map((l, i) => (
              <React.Fragment key={l.title}>
                {i > 0 && (
                  <div className={styles.flow} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                )}
                <div className={`${styles.layer} ${l.base ? styles.layerBase : ""}`} {...reveal("up", i * 0.12)}>
                  <h3>{l.title}</h3>
                  <ul>
                    {l.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </React.Fragment>
            ))}
          </div>
          <ul className={styles.pledge}>
            {pledge.map((p, i) => (
              <li key={p} {...reveal("up", i * 0.08)}>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section id="capabilities" className={styles.alt}>
        <div className={styles.wrap}>
          <SectionHead lines={["Core Capabilities"]} />
          <div className={styles.bento}>
            {capabilities.map((c, i) => (
              <article className={styles.tile} key={c.title} {...reveal("up", (i % 3) * 0.12)}>
                <div className={styles.chip}>
                  <Icon name={c.icon} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FROM CHAOS TO CLARITY */}
      <section id="steps">
        <div className={styles.wrap}>
          <SectionHead lines={["From Chaos to Clarity", "in Three Steps"]} />
          <Journey />
        </div>
      </section>

      {/* COMPARISON */}
      <section id="compare" className={styles.alt}>
        <div className={styles.wrap}>
          <SectionHead eyebrow="Comparison" lines={["How MetricsMaster Compares"]} />
          <div className={styles.scroll} {...reveal("up")}>
            <table className={styles.cmp}>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {compareCols.map((c) => (
                    <th scope="col" key={c}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map(([feature, ...marks]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    {marks.map((m, i) => (
                      <td key={i} className={i === marks.length - 1 ? styles.us : ""}>
                        <Mark type={m} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TIMELINE (DARK) */}
      <section id="timeline" className={styles.dark}>
        <div className={styles.wrap}>
          <SectionHead eyebrow="Timeline" lines={["Deploy in 90 Days"]} />
          <ol className={styles.phases}>
            {phases.map((p, i) => (
              <li key={p.phase} {...reveal("wipe", i * 0.35)}>
                <p className={styles.eyebrow}>{p.phase}</p>
                <p className={styles.dur}>{p.dur}</p>
                <h3>{p.title}</h3>
                <ul className={styles.ticks}>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className={styles.final}>
        <div className={styles.wrap}>
          <Words lines={["Ready to End Metric Chaos?"]} />
          <p className={styles.ctaLine} {...reveal("up", 0.15)}>
            <span>MetricsMaster helps organizations build trusted metrics for the AI era.</span>{" "}
            <span>Start with a pilot and see results quickly.</span>
          </p>
          <Link href="/contact/" className={styles.ctaLink} {...reveal("up", 0.4)}>
            Start your pilot
          </Link>
        </div>
      </section>
    </div>
  );
}