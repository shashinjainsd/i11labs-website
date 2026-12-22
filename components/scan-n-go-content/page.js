"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  LayoutGrid,
  MessageCircle,
  Activity,
  Zap,
  FileText,
  Server,
  BarChart3,
  Network,
  TrendingDown,
  CloudCog,
  Box,
  Users,
  Mail,
  Hash,
  Linkedin,
  Globe,
  Lock,
  KeyRound,
  ShieldCheck,
  Eye,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import styles from "./scan-n-go.module.css";
import BookingSidebar from "../booking-sidebar/page.js";

/* ------------------------------------------------------------------
   Pictures live in /public/images/scan-n-go/.
   Screens that are drawn in code (capability thumbnails, AIOps
   dashboard, AI chat) need no image file.
------------------------------------------------------------------- */
const IMG = {
  hero: "/images/scan-n-go/hero.png",
  introVisual: "/images/scan-n-go/intro-visual.png", // web window + phone in one picture
  /* "Two applications" panels: these rotate automatically */
  webApp: [1, 2, 3, 4].map((n) => `/images/scan-n-go/web-app-${n}.png`),
  mobileApp: [1, 2, 3, 4, 5, 6].map((n) => `/images/scan-n-go/mobile-app-${n}.png`),
  /* "How it works": one picture per step */
  stepsMobile: [1, 2, 3, 4, 5, 6].map((n) => `/images/scan-n-go/steps-mobile-${n}.png`),
  stepsWeb: [1, 2, 3, 4].map((n) => `/images/scan-n-go/steps-web-${n}.png`),
};

const ICON = { size: 18, strokeWidth: 2 };
const STEP_MS = 4000; // how long each "How it works" step stays active
const SLIDE_MS = 3500; // how long each picture stays in the "Two applications" panels

/* ---------------- content ---------------- */

const capabilities = [
  {
    icon: <LayoutGrid {...ICON} />,
    title: "IT Asset Management",
    tagline: "Know your assets. Manage them with ease.",
    desc: "Keep device information organized and accessible. Find assets using their Asset ID, view device details and manage asset-related activities.",
    link: { text: "See the web application", href: "#web-application" },
    screen: "assets",
  },
  {
    icon: <MessageCircle {...ICON} />,
    title: "Employee IT Support",
    tagline: "Give employees a simpler way to get help.",
    desc: "Employees and IT teams can scan device QR codes, view device information, describe problems through text chat and get AI-assisted troubleshooting guidance.",
    link: { text: "See the mobile application", href: "#mobile-application" },
    screen: "assistant",
  },
  {
    icon: <Activity {...ICON} />,
    title: "AIOps & Agentic AI",
    tagline: "Find problems earlier. Take action faster.",
    desc: "Use AI to identify operational issues, understand system logs, investigate root causes, generate insights and automate supported IT workflows.",
    link: { text: "Explore AIOps", href: "#aiops" },
    screen: "ops",
  },
];

/* images: add more pictures to each array and they rotate automatically */
const apps = [
  {
    id: "mobile-application",
    label: "Mobile Application · For employees and IT teams",
    title: ["Get help with your work", "devices wherever you are."],
    points: [
      "Scan QR codes attached to devices.",
      "View available device information.",
      "Describe technical issues through text chat.",
      "Get assistance from the AI assistant.",
      "Follow relevant troubleshooting guidance.",
      "Raise or update support requests.",
    ],
    images: IMG.mobileApp,
    alt: "SCAN-N-Go mobile application",
    variant: "tall",
  },
  {
    id: "web-application",
    label: "Web Application · For IT administrators",
    title: ["Manage device information and", "support activities from one place."],
    points: [
      "View and manage device records.",
      "Find devices using their Asset ID.",
      "Check available device information.",
      "View and manage support requests.",
      "Keep track of asset-related activities.",
    ],
    images: IMG.webApp,
    alt: "SCAN-N-Go web application",
    variant: "wide",
  },
];

/* image: the picture shown while that step is active */
const flows = [
  {
    title: "Mobile Application",
    variant: "tall",
    steps: [
      { title: "Open the App", desc: "Launch SCAN-N-Go on your phone.", image: IMG.stepsMobile[0] },
      { title: "Scan Your Device", desc: "Scan the QR code attached to your laptop, desktop or other supported device.", image: IMG.stepsMobile[1] },
      { title: "View Device Information", desc: "Access the information linked to your device.", image: IMG.stepsMobile[2] },
      { title: "Describe the Issue", desc: "Tell the AI assistant what’s happening through a simple text conversation.", image: IMG.stepsMobile[3] },
      { title: "Get Troubleshooting Guidance", desc: "Receive relevant suggestions to help understand and address the issue.", image: IMG.stepsMobile[4] },
      { title: "Get Further Support", desc: "If additional help is needed, raise or update a support request for the IT team.", image: IMG.stepsMobile[5] },
    ],
  },
  {
    title: "Web Application",
    variant: "wide",
    steps: [
      { title: "Sign In", desc: "Access the SCAN-N-Go web application.", image: IMG.stepsWeb[0] },
      { title: "Find Your Asset", desc: "Enter the Asset ID to search for a device.", image: IMG.stepsWeb[1] },
      { title: "View Device Details", desc: "Access the available asset information.", image: IMG.stepsWeb[2] },
      { title: "Manage Support Activities", desc: "Review support requests and manage asset-related activities.", image: IMG.stepsWeb[3] },
    ],
  },
];

const aiops = [
  { icon: <Zap {...ICON} />, title: ["Automated Issue", "Detection and Resolution"], desc: "Identify operational issues and support faster resolution through approved automation." },
  { icon: <FileText {...ICON} />, title: ["Insights from System Logs"], desc: "Analyse system logs to identify unusual patterns, understand activity and surface useful insights." },
  { icon: <Server {...ICON} />, title: ["Automated Infrastructure", "Provisioning"], desc: "Create infrastructure through workflows with automated approval steps." },
  { icon: <BarChart3 {...ICON} />, title: ["AI-Assisted Dashboards"], desc: "Bring important operational information together in dashboards that help teams understand what’s happening." },
  { icon: <Network {...ICON} />, title: ["Automated Root Cause Analysis"], desc: "Investigate incidents and identify possible reasons behind service and infrastructure issues." },
  { icon: <TrendingDown {...ICON} />, title: ["Performance", "Degradation Prediction"], desc: "Identify warning signs that could indicate a drop in service performance." },
  { icon: <CloudCog {...ICON} />, title: ["Cloud Cost Optimization"], desc: "Understand cloud spending through cost insights and identify opportunities to improve efficiency." },
  { icon: <Box {...ICON} />, title: ["Self-Healing Containers"], desc: "Support automated recovery of containers when supported issues are detected." },
];

const opsBars = [30, 42, 34, 46, 38, 54, 46, 100, 56, 44, 54, 46];
const opsSignals = [
  { signal: "Container restart", service: "payments-api", status: "Self-healed", tone: "green" },
  { signal: "Latency trending up", service: "auth-service", status: "Predicted", tone: "amber" },
  { signal: "Unusual log pattern", service: "vpn-gateway", status: "Investigating", tone: "red" },
  { signal: "Cost anomaly", service: "analytics-cluster", status: "Insight", tone: "grey" },
];

const channels = [
  { icon: <Users {...ICON} />, name: "Microsoft Teams" },
  { icon: <Mail {...ICON} />, name: "Email" },
  { icon: <MessageCircle {...ICON} />, name: "WhatsApp" },
  { icon: <Hash {...ICON} />, name: "Slack" },
  { icon: <Linkedin {...ICON} />, name: "LinkedIn" },
  { icon: <Globe {...ICON} />, name: "Website" },
];

const agentHelps = [
  "Answer questions about IT operations.",
  "Provide incident and support updates.",
  "Help teams understand system issues.",
  "Share relevant troubleshooting guidance.",
  "Assist with operational workflows.",
  "Coordinate supported actions across connected systems.",
];

const chat = [
  { from: "you", text: "Any update on the VPN incident?" },
  { from: "agent", text: "The incident is being investigated. System logs show an unusual pattern of failed sign-ins on the gateway." },
  { from: "you", text: "What should I tell affected users?" },
  { from: "agent", text: "Here is the relevant troubleshooting guidance to share. I can also update the support request for the IT team.", actions: ["Share guidance", "Update request"] },
];

const integrationsLeft = [
  { title: "Microsoft Intune", desc: "Connect with managed device information and relevant device details." },
  { title: "Microsoft Entra ID", desc: "Enable secure sign-in and manage employee access to applications and resources." },
  { title: "Email, WhatsApp, Slack and More", desc: "Make AI assistance accessible through supported communication channels." },
];
const integrationsRight = [
  { title: "ServiceNow", desc: "Manage IT asset records and support incidents while keeping service workflows organized." },
  { title: "Microsoft Teams", desc: "Bring AI-assisted communication and operational updates into a familiar workspace." },
  { title: "AI Agent", desc: "Connect information, understand requests and coordinate supported workflows." },
];
/* hub lines, drawn in a 400 x 410 box: card centres at y = 61 / 205 / 349, circle centre at 200,205 */
const hubPaths = [
  "M0 61 C80 61 92 178 126 199",
  "M0 205 L124 205",
  "M0 349 C80 349 92 232 126 211",
  "M400 61 C320 61 308 178 274 199",
  "M400 205 L276 205",
  "M400 349 C320 349 308 232 274 211",
];

const security = [
  { icon: <Lock {...ICON} />, title: "Secure Sign-In", desc: "Users authenticate before accessing protected information." },
  { icon: <KeyRound {...ICON} />, title: "Access Permissions", desc: "Users access information and features based on their assigned permissions." },
  { icon: <ShieldCheck {...ICON} />, title: "Approval-Based Actions", desc: "Infrastructure and operational actions can follow defined approval workflows." },
  { icon: <Eye {...ICON} />, title: "Activity Visibility", desc: "Keep track of relevant activities, operational actions and support updates." },
];

/* ---------------- hooks ---------------- */

/* true once the element has scrolled into view (and stays true) */
function useInView(options = { threshold: 0.35 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return [ref, inView];
}

/* adds data-shown="true" to every [data-reveal] element as it scrolls in */
function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.shown = "true";
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}

/* ---------------- small building blocks ---------------- */

const d = (i) => ({ "--d": i }); // reveal delay step

function SectionTitle({ label, lines, sub, dark = false }) {
  return (
    <div className={styles.titleWrap}>
      <p className={`${styles.label} ${dark ? styles.labelDark : ""}`} data-reveal="">{label}</p>
      <div className={styles.titleBlock} data-reveal="" style={d(1)}>
        <h2 className={`${styles.heading} ${dark ? styles.headingLight : ""}`}>
          {lines.map((l, i) => (
            <React.Fragment key={l}>
              {i > 0 && <br />}
              {l}
            </React.Fragment>
          ))}
        </h2>
      </div>
      {sub && (
        <p className={`${styles.subText} ${dark ? styles.subTextDark : ""}`} data-reveal="" style={d(2)}>
          {sub}
        </p>
      )}
    </div>
  );
}

function BrowserBar({ title }) {
  return (
    <div className={styles.browserBar}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.browserUrl}>{title}</span>
    </div>
  );
}

/* pictures that cross-fade on their own; one picture just shows */
function Slideshow({ images, alt, className = "", interval = SLIDE_MS, active }) {
  const [auto, setAuto] = useState(0);
  const shown = active ?? auto;
  useEffect(() => {
    if (active !== undefined || images.length < 2) return undefined;
    const t = setInterval(() => setAuto((i) => (i + 1) % images.length), interval);
    return () => clearInterval(t);
  }, [active, images.length, interval]);

  return (
    <div className={`${styles.shot} ${className}`}>
      {images.map((src, i) => (
        <Image
          key={`${src}-${i}`}
          src={src}
          alt={i === shown ? alt : ""}
          fill
          sizes="(max-width: 991px) 100vw, 60vw"
          className={`${styles.shotImg} ${i === shown ? styles.shotImgOn : ""}`}
        />
      ))}
    </div>
  );
}

/* ---------------- screens drawn in code ---------------- */

function AssetsScreen() {
  const rows = [
    ["ASSET-001", "Apple MacBook Pro 14”", "Shri", "In use"],
    ["ASSET-002", "Dell XPS 13", "Scott", "In use"],
    ["ASSET-003", "Lenovo ThinkPad X1", "—", "Available"],
    ["ASSET-004", "HP EliteBook 840", "John", "In use"],
    ["ASSET-005", "Apple iMac 24”", "—", "Repair"],
    ["ASSET-006", "Dell Latitude 7440", "Priya", "In use"],
    ["ASSET-007", "Surface Laptop 5", "—", "Available"],
    ["ASSET-008", "Apple MacBook Air", "Ravi", "In use"],
  ];
  return (
    <div className={`${styles.window} ${styles.windowSm}`}>
      <BrowserBar title="Scan-N-Go · Web" />
      <div className={styles.assetsBody}>
        <aside className={styles.assetsSide}>
          <b>Scan-N-Go</b>
          {["Chat", "Dashboard", "Incidents", "Assets", "Logs", "Monitoring", "Cloud Costs"].map((s) => (
            <span key={s} className={s === "Assets" ? styles.sideOn : ""}>{s}</span>
          ))}
        </aside>
        <div className={styles.assetsMain}>
          <div className={styles.assetsHead}>
            <b>Assets</b>
            <span className={styles.assetsBtn}>+ Register asset</span>
          </div>
          <div className={`${styles.assetsRow} ${styles.assetsRowHead}`}>
            <span>Asset ID</span>
            <span>Device</span>
            <span>Assigned</span>
            <span>Status</span>
          </div>
          {rows.map((r) => (
            <div className={styles.assetsRow} key={r[0]}>
              {r.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AssistantScreen() {
  const chips = ["System running slow", "Apps crashing", "Battery draining fast", "Wi-Fi keeps dropping", "Laptop issue with", "Laptop issue with"];
  return (
    <div className={styles.phone}>
      <div className={styles.phoneScreen}>
        <div className={styles.phoneStatus}>
          <span>1:24</span>
          <span className={styles.phoneIcons} />
        </div>
        <div className={styles.phoneNav}>
          <ChevronLeft size={12} />
          <b>AI Assistant</b>
          <span />
        </div>
        <span className={styles.phoneBadge}>
          <Sparkles size={12} />
        </span>
        <p className={styles.phoneHi}>
          Hi, Scott
          <br />
          How can i help you ?
        </p>
        <p className={styles.phoneNote}>Context about your MacBook Pro is already attached.</p>
        <div className={styles.phoneChips}>
          {chips.map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function OpsScreen({ animate = true, compact = false }) {
  return (
    <div className={`${styles.window} ${compact ? styles.windowSm : ""}`}>
      <BrowserBar title="Scan-N-Go · AIOps · Sample view" />
      <div className={styles.opsBody}>
        <p className={styles.opsTitle}>Operations overview</p>
        <div className={styles.opsStats}>
          {[
            ["24", "Issues detected"],
            ["17", "Auto-resolved"],
            ["3", "At risk"],
          ].map(([n, l]) => (
            <div key={l}>
              <b>{n}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
        <div className={`${styles.opsBars} ${animate ? styles.opsBarsOn : ""}`}>
          {opsBars.map((h, i) => (
            <i key={i} style={{ height: `${h}%`, "--i": i }} className={h === 100 ? styles.barHot : ""} />
          ))}
        </div>
        {!compact && (
          <>
            <p className={styles.opsCaption}>Signals over time</p>
            <div className={`${styles.opsRow} ${styles.opsRowHead}`}>
              <span>Signal</span>
              <span>Service</span>
              <span>Status</span>
            </div>
            {opsSignals.map((r) => (
              <div className={styles.opsRow} key={r.signal}>
                <span>{r.signal}</span>
                <span>{r.service}</span>
                <span>
                  <em className={`${styles.pill} ${styles[`pill_${r.tone}`]}`}>{r.status}</em>
                </span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function ChatScreen({ start }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start || count >= chat.length) return undefined;
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 400 : 1300);
    return () => clearTimeout(t);
  }, [start, count]);

  return (
    <div className={styles.window}>
      <BrowserBar title="AI Agent · Sample conversation" />
      <div className={styles.chatBody}>
        {chat.slice(0, count).map((m, i) => (
          <div key={i} className={m.from === "you" ? styles.msgYou : styles.msgAgent}>
            <span className={styles.msgWho}>{m.from === "you" ? "You" : "AI Agent"}</span>
            <p>{m.text}</p>
            {m.actions && (
              <div className={styles.msgActions}>
                <span className={styles.msgBtnDark}>{m.actions[0]}</span>
                <span className={styles.msgBtn}>{m.actions[1]}</span>
              </div>
            )}
          </div>
        ))}
        <div className={styles.typing} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className={styles.chatInput}>
          <span>Ask about IT operations...</span>
          <b>Send</b>
        </div>
      </div>
    </div>
  );
}

/* ---------------- sections ---------------- */

function CapabilityCard({ c, i }) {
  return (
    <div className={`${styles.capCard} h-100`} data-reveal="" style={d(i)}>
      <div className={styles.capBody}>
        <span className={styles.iconBox}>{c.icon}</span>
        <h3 className={styles.capTitle}>{c.title}</h3>
        <p className={styles.capTagline}>{c.tagline}</p>
        <p className={styles.cardText}>{c.desc}</p>
        <a href={c.link.href} className={styles.underLink}>
          {c.link.text} <ArrowRight size={13} strokeWidth={2} />
        </a>
      </div>
      <div className={`${styles.capScreen} ${styles[`capScreen_${c.screen}`]}`} aria-hidden="true">
        {c.screen === "assets" && <AssetsScreen />}
        {c.screen === "assistant" && <AssistantScreen />}
        {c.screen === "ops" && <OpsScreen compact />}
      </div>
    </div>
  );
}

function StepFlow({ title, steps, variant }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.3 });

  useEffect(() => {
    if (!inView || paused) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, inView, paused, steps.length]);

  return (
    <div className={styles.flow} ref={ref} data-reveal="">
      <div className={styles.flowList} onMouseLeave={() => setPaused(false)}>
        <h3 className={styles.flowTitle}>{title}</h3>
        <ol className={styles.flowSteps}>
          {steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className={`${styles.flowStep} ${i === active ? styles.flowStepActive : ""}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => {
                  setActive(i);
                  setPaused(true);
                }}
                aria-current={i === active ? "step" : undefined}
              >
                <span className={styles.flowNum}>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className={styles.flowStepTitle}>{s.title}</span>
                  <span className={styles.flowStepText}>{s.desc}</span>
                </span>
                {i === active && (
                  <span
                    key={`${active}-${paused}`}
                    className={`${styles.flowProgress} ${inView && !paused ? styles.flowProgressRun : ""}`}
                    style={{ "--ms": `${STEP_MS}ms` }}
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <Slideshow
        images={steps.map((s) => s.image)}
        active={active}
        alt={`${title}: ${steps[active].title}`}
        className={`${styles.flowShot} ${styles[`shot_${variant}`]}`}
      />
    </div>
  );
}

function SecurityGraphic() {
  return (
    <svg className={styles.securityGraphic} viewBox="0 0 400 400" aria-hidden="true">
      <g className={styles.spinSlow}>
        <circle cx="200" cy="200" r="190" className={styles.ringSolid} strokeDasharray="300 60" />
        <circle cx="200" cy="10" r="6" className={styles.dotRed} />
      </g>
      <g className={styles.spinReverse}>
        <circle cx="200" cy="200" r="150" className={styles.ringDotted} />
        <circle cx="200" cy="50" r="5" className={styles.dotRed} />
        <circle cx="200" cy="350" r="4" className={styles.dotRed} />
      </g>
      <g className={styles.spinFast}>
        <circle cx="200" cy="200" r="112" className={styles.ringSolid} strokeDasharray="90 40" />
      </g>
      <path
        d="M200 108 L268 140 V222 C268 262 240 290 200 304 C160 290 132 262 132 222 V140 Z"
        className={styles.shield}
      />
      <path
        d="M200 108 L268 140 V222 C268 262 240 290 200 304 C160 290 132 262 132 222 V140 Z"
        className={styles.shieldDraw}
        pathLength="100"
      />
      {/* lock: the shackle lifts (unlocked) and drops back in (locked) on a loop */}
      <g className={styles.lockGroup}>
        <path d="M184 208 V190 a16 16 0 0 1 32 0 V208" className={`${styles.lockBody} ${styles.lockShackle}`} />
        <rect x="174" y="204" width="52" height="40" className={`${styles.lockBody} ${styles.lockCase}`} />
        <line x1="200" y1="218" x2="200" y2="230" className={`${styles.lockBody} ${styles.lockKey}`} />
      </g>
    </svg>
  );
}

/* ---------------- page ---------------- */

export default function ScanNGoContent() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [hubHover, setHubHover] = useState(-1);
  const pageRef = useRef(null);
  const [opsRef, opsIn] = useInView({ threshold: 0.3 });
  const [chatRef, chatIn] = useInView({ threshold: 0.35 });

  useReveal(pageRef);

  const hubCard = (c, i) => (
    <div
      key={c.title}
      className={`${styles.intCard} ${hubHover === i ? styles.intCardOn : ""}`}
      onMouseEnter={() => setHubHover(i)}
      onMouseLeave={() => setHubHover(-1)}
      data-reveal=""
      style={d(i % 3)}
    >
      <h3 className={styles.intTitle}>{c.title}</h3>
      <p className={styles.cardText}>{c.desc}</p>
    </div>
  );

  return (
    <div className={styles.page} ref={pageRef}>
      {/* HERO */}
      <section className={styles.hero}>
        <Image src={IMG.hero} alt="" fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`container ${styles.heroContent}`}>
          <h1 className={styles.heroHeading}>Scan-N-Go</h1>
          <p className={styles.heroSub}>Intelligent IT Asset Management, Support &amp; Operations</p>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.section}>
        <div className="container">
          <div className="row gy-5 align-items-center">
            <div className="col-12 col-lg-5">
              <div className={styles.titleBlock} data-reveal="">
                <h2 className={styles.introHeading}>
                  IT support
                  <br />
                  and operations,
                  <br />
                  all in one place.
                </h2>
              </div>
              <p className={`${styles.bodyText} ${styles.indent}`} data-reveal="" style={d(1)}>
                Manage your IT assets, help employees resolve device issues and keep your IT operations running
                smoothly with AI.
              </p>
              <div className={`d-flex flex-wrap gap-3 ${styles.indent} ${styles.introBtns}`} data-reveal="" style={d(2)}>
                <button type="button" className={styles.btnPrimary} onClick={() => setIsBookingOpen(true)}>
                  Book a Demo <ArrowRight size={16} strokeWidth={2} />
                </button>
                <a href="#platform" className={styles.btnOutline}>
                  Explore the Platform
                </a>
              </div>
            </div>
            <div className="col-12 col-lg-7">
              <div className={styles.introVisual} data-reveal="" style={d(1)}>
                <Image
                  src={IMG.introVisual}
                  alt="SCAN-N-Go web application and mobile application"
                  fill
                  priority
                  sizes="(max-width: 991px) 100vw, 58vw"
                  className={styles.introImg}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONE PLATFORM */}
      <section id="platform" className={`${styles.section} ${styles.bgGrey}`}>
        <div className="container">
          <SectionTitle
            label="One platform. Three powerful capabilities."
            lines={["Everything your IT team", "needs, working together."]}
            sub="From managing company devices to identifying operational issues, SCAN-N-Go brings everyday IT activities into one connected platform."
          />
          <div className="row g-3 g-lg-4">
            {capabilities.map((c, i) => (
              <div className="col-12 col-md-6 col-lg-4" key={c.title}>
                <CapabilityCard c={c} i={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO APPLICATIONS */}
      <section className={styles.section}>
        <div className="container">
          <SectionTitle
            label="Two applications. One connected platform."
            lines={["Designed for the people", "who manage IT and", "the people who use it."]}
          />
          {apps.map((a) => (
            <div id={a.id} className={`row gy-4 align-items-center ${styles.appRow}`} key={a.id}>
              <div className="col-12 col-lg-5">
                <p className={`${styles.label} ${styles.labelFlush}`} data-reveal="">{a.label}</p>
                <h3 className={styles.subHeading} data-reveal="" style={d(1)}>
                  {a.title[0]}
                  <br />
                  {a.title[1]}
                </h3>
                <ul className={styles.checkList}>
                  {a.points.map((pt, i) => (
                    <li key={pt} data-reveal="" style={d(i + 2)}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-12 col-lg-7">
                <div data-reveal="" style={d(1)}>
                  <Slideshow images={a.images} alt={a.alt} className={`${styles.appShot} ${styles[`shot_${a.variant}`]}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className={`${styles.section} ${styles.bgGrey}`}>
        <div className="container">
          <SectionTitle label="How it works" lines={["From finding a device to", "getting the right support."]} />
          <div className={styles.flows}>
            {flows.map((f) => (
              <StepFlow key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* AIOPS */}
      <section id="aiops" className={styles.section}>
        <div className="container">
          <SectionTitle
            label="AIOps & Intelligent IT Operations"
            lines={["Don't just monitor IT problems.", "Understand them and act on them."]}
            sub="SCAN-N-Go uses AI-powered operational capabilities to help IT teams identify issues, understand what is happening and take action before small problems become bigger disruptions."
          />
          <div className="row gy-4">
            <div className="col-12 col-lg-5">
              <div className={styles.opsSticky}>
                <div className={styles.opsPanel} ref={opsRef} data-reveal="">
                  <OpsScreen animate={opsIn} />
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-7">
              <div className={styles.opsGrid}>
                {aiops.map((c, i) => (
                  <div className={styles.featCard} key={c.title.join(" ")} data-reveal="" style={d(i % 2)}>
                    <span className={styles.iconBox}>{c.icon}</span>
                    <h3 className={styles.featTitle}>
                      {c.title[0]}
                      {c.title[1] && (
                        <>
                          <br />
                          {c.title[1]}
                        </>
                      )}
                    </h3>
                    <p className={styles.cardText}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI ASSISTANT */}
      <section className={`${styles.section} ${styles.bgGrey}`}>
        <div className="container">
          <SectionTitle
            label="Agentic AI & Connected Communication"
            lines={["Your AI assistant, available", "across the tools your teams use."]}
            sub="Bring AI-powered assistance closer to employees and operations teams through familiar communication channels."
          />
          <div className="row gy-5 align-items-start">
            <div className="col-12 col-lg-5">
              <h3 className={styles.blockTitle} data-reveal="">Connect through your preferred channels</h3>
              <div className={styles.channels}>
                {channels.map((c, i) => (
                  <div className={styles.channel} key={c.name} data-reveal="" style={d(i)}>
                    <span className={styles.channelIcon}>{c.icon}</span>
                    {c.name}
                  </div>
                ))}
              </div>
              <h3 className={`${styles.blockTitle} ${styles.blockTitleGap}`} data-reveal="">
                What can the AI Agent help with?
              </h3>
              <ul className={styles.checkList}>
                {agentHelps.map((pt, i) => (
                  <li key={pt} data-reveal="" style={d(i)}>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-12 col-lg-7">
              <div className={styles.chatPanel} ref={chatRef} data-reveal="">
                <ChatScreen start={chatIn} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className={styles.section}>
        <div className="container">
          <SectionTitle
            label="Connected enterprise systems"
            lines={["Works with your", "existing IT ecosystem."]}
            sub="SCAN-N-Go connects with enterprise tools to bring device information, user access, support activities and operational workflows together."
          />
          <div className={styles.hub}>
            <div className={styles.hubCol}>{integrationsLeft.map((c, i) => hubCard(c, i))}</div>
            <div className={styles.hubCenter} data-reveal="">
              <svg className={styles.hubLines} viewBox="0 0 400 410" preserveAspectRatio="none" aria-hidden="true">
                {hubPaths.map((p, i) => (
                  <g key={p} className={hubHover === i ? styles.hubLineOn : ""}>
                    <path d={p} className={styles.hubLine} />
                    {/* round dots that travel along the line towards the centre */}
                    <path d={p} className={styles.hubFlow} style={{ animationDelay: `${i * -0.4}s` }} />
                  </g>
                ))}
              </svg>
              <div className={styles.hubCircle}>
                <span className={styles.hubName}>Scan-N-Go</span>
                <span className={styles.hubSub}>One platform</span>
              </div>
            </div>
            <div className={styles.hubCol}>{integrationsRight.map((c, i) => hubCard(c, i + 3))}</div>
          </div>
        </div>
      </section>

      {/* SECURITY (DARK) */}
      <section className={`${styles.section} ${styles.bgDark}`}>
        <div className="container">
          <div className="row gy-5 align-items-center">
            <div className="col-12 col-lg-5">
              <SectionTitle
                dark
                label="Security & control"
                lines={["Smarter automation.", "The right level", "of control."]}
                sub="SCAN-N-Go is designed to work with your organization’s access rules and approval requirements."
              />
              <div className={styles.secGrid}>
                {security.map((s, i) => (
                  <div className={styles.secItem} key={s.title} data-reveal="" style={d(i)}>
                    <span className={`${styles.iconBox} ${styles.iconBoxDark}`}>{s.icon}</span>
                    <h3 className={styles.secTitle}>{s.title}</h3>
                    <p className={styles.secText}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-lg-6 offset-lg-1 text-center" data-reveal="">
              <SecurityGraphic />
            </div>
          </div>
        </div>
      </section>

      <BookingSidebar isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}