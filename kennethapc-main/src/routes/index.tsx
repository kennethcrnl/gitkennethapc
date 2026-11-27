import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Workflow, Bot, Plug, Briefcase, Database, Users, ArrowRight, ExternalLink, Expand, ChevronDown, AlertTriangle, Wrench, TrendingUp, Clock, Globe } from "lucide-react";
import { ThemeToggle, useTheme } from "@/components/theme-toggle";
import { ToolsMarquee } from "@/components/tools-marquee";
import { caseStudies } from "@/lib/case-studies";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/kenneth_dp_aura_cutout.png.asset.json";
import w0 from "@/assets/work_Auto_Sort_Gmail_Attachments_on_Drive.asset.json";
import w1 from "@/assets/work_Automated_Transaction_Reporting_Workflow.asset.json";
import w2 from "@/assets/work_AI_Chat_Bot.asset.json";
import w3 from "@/assets/work_AI_Front_Desk_Assistant.asset.json";
import w4 from "@/assets/work_AI_Recruitment_and_Job_Posting_Assistant.asset.json";
import w5 from "@/assets/work_AI-Powered_Job_Finder_Resume_Enhancer.asset.json";
import w6 from "@/assets/work_Asana_Lead_Management_Engagement_Automation.asset.json";
import w7 from "@/assets/work_Audio_Transcription_Post_Generation_Automation.asset.json";
import w8 from "@/assets/work_Automated_Lead_Data_Enrichment_System.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kenneth Coronel | Automation Specialist" },
      { name: "description", content: "Kenneth Andrew Coronel builds automations with n8n, Zapier and Make.com: services, projects, pricing and contact." },
      { property: "og:title", content: "Kenneth Coronel — Automation Specialist" },
      { property: "og:description", content: "Automations with n8n, Zapier and Make.com that save hours every week." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const links = ["home", "services", "work", "contact"];
const services = [
  [Bot, "AI Agents & Chatbots", "Develop intelligent AI agents and chatbots that handle inquiries, automate conversations, retrieve information, and assist users with everyday business tasks."],
  [Workflow, "Workflow Automation", "Design automated workflows that connect different applications, eliminate repetitive manual tasks, and streamline day-to-day business operations."],
  [Plug, "API & System Integration", "Connect different platforms, applications, and services using APIs and webhooks to enable seamless data exchange and communication between systems."],
  [Briefcase, "Business Process Automation", "Automate routine business processes, administrative tasks, and operational activities to improve efficiency, reduce manual work, and minimize errors."],
  [Database, "Data Processing & Management", "Streamlines data gathering, extraction, processing, organization, and report generation to improve data accuracy, accessibility, and overall efficiency."],
  [Users, "CRM & Lead Follow-Up Automation", "Automate lead collection, data enrichment, CRM updates, follow-up reminders, and engagement workflows to help businesses manage prospects and maintain consistent communication."],
] as const;
const works: [{ url: string }, string, string, string[]][] = [
  [w0, "Auto Sort Gmail Attachments on Drive", "Automatically extracts email attachments, organizes files in Google Drive, records details in Google Sheets, and sends notifications.", ["Make", "Gmail", "Gemini", "Google Drive", "Google Sheets"]],
  [w1, "Automated Transaction Reporting Workflow", "Retrieves transaction data from Xero, tracks completed tasks in Asana, and organizes reports in Google Sheets.", ["Make", "Asana", "Xero", "Google Sheets"]],
  [w2, "AI Chatbot", "Answers user inquiries using AI, retrieves information from Google Docs, and maintains conversation context.", ["n8n", "Webhook", "Google Docs", "Gemini"]],
  [w3, "AI Front Desk Assistant", "Automates appointment inquiries, availability checking, bookings, rescheduling, and cancellations.", ["n8n", "Vapi", "Google Calendar", "Airtable"]],
  [w4, "AI Recruitment and Job Posting Assistant", "Processes resumes, evaluates applicants, generates questionnaires, sends emails, and schedules interviews.", ["n8n", "OpenRouter", "Airtable", "Google Drive", "Gmail", "Google Calendar"]],
  [w5, "AI-Powered Job Finder & Resume Enhancer", "Finds job opportunities, improves resumes using AI, and prepares customized job application emails.", ["n8n", "Slack", "Gemini", "OpenRouter", "Google Docs", "Google Drive", "Gmail"]],
  [w6, "Asana Lead Management & Engagement Automation", "Automates lead follow-ups, client engagement, email notifications, and content generation based on task status.", ["Zapier", "Asana", "Gmail", "Google Drive", "AI by Zapier"]],
  [w7, "Audio Transcription & Post Generation Automation", "Converts audio files into transcripts, generates blog posts, and creates social media content.", ["Zapier", "Google Drive", "AI by Zapier", "Facebook Pages"]],
  [w8, "Automated Lead Data Enrichment System", "Collects and enriches lead information, categorizes prospects, and notifies the sales team.", ["Zapier", "Apollo", "Google Sheets", "Slack", "Gmail", "AI by Zapier"]],
];

function Tag({ children }: { children: React.ReactNode }) {
  return <p className="reveal mb-2 inline-block rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs uppercase tracking-widest text-primary">{children}</p>;
}
function Title({ a, b }: { a: string; b: string }) {
  return <h2 className="reveal text-3xl font-semibold sm:text-4xl">{a} <span className="text-primary">{b}</span></h2>;
}

function Words({ text, base = 0 }: { text: string; base?: number }) {
  return <>{text.split(" ").map((w, i) => <span key={i}><span className="word"><span style={{ transitionDelay: `${base + i * 70}ms` }}>{w}</span></span>{" "}</span>)}</>;
}


function Effects() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const dot = useRef<HTMLDivElement>(null); const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t0 = performance.now(); let raf = 0;
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1200); setPct(Math.round(k * 100)); if (k < 1) raf = requestAnimationFrame(tick); else setTimeout(() => setDone(true), 250); };
    raf = requestAnimationFrame(tick);
    const bar = document.getElementById("progress");
    const onScroll = () => { const h = document.documentElement; if (bar) bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`; };
    let x = 0, y = 0, rx = 0, ry = 0, loop = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      const hot = (e.target as HTMLElement).closest("a,button,.card-hover");
      ring.current?.classList.toggle("big", !!hot);
    };
    const follow = () => {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      loop = requestAnimationFrame(follow);
    };
    const fine = matchMedia("(pointer: fine)").matches;
    if (fine) { addEventListener("mousemove", onMove); loop = requestAnimationFrame(follow); }
    const mags = document.querySelectorAll<HTMLElement>(".magnetic");
    const mm = (e: MouseEvent) => { const el = e.currentTarget as HTMLElement; const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; };
    const ml = (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    if (fine) mags.forEach((m) => { m.addEventListener("mousemove", mm); m.addEventListener("mouseleave", ml); });
    addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(loop); removeEventListener("scroll", onScroll); removeEventListener("mousemove", onMove); mags.forEach((m) => { m.removeEventListener("mousemove", mm); m.removeEventListener("mouseleave", ml); }); };
  }, []);
  return (
    <>
      <div className={`preloader ${done ? "gone" : ""}`} aria-hidden>
        <span className="font-display text-5xl text-primary">KC</span>
        <span className="font-display text-8xl">{pct}%</span>
      </div>
      <div id="progress" className="progress" />
      <div ref={dot} className="cursor-dot" /><div ref={ring} className="cursor-ring" />
    </>
  );
}

function Roll({ children }: { children: string }) {
  return <span className="roll"><span data-text={children}>{children}</span></span>;
}

function Index() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState<number | null>(null);
  const theme = useTheme();
  const [zoom, setZoom] = useState<{ src: string; title: string } | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    return () => { io.disconnect(); spy.disconnect(); };
  }, []);

  return (
    <div className="font-body">
      <Effects />
      <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 pt-3 md:flex md:justify-between md:px-6 md:py-3">
          <a href="#home" className="min-w-0 leading-tight"><span className="font-display text-2xl text-primary">KC</span></a>
          <ul className="order-3 col-span-2 mt-1 grid grid-cols-4 md:order-none md:mt-0 md:flex md:gap-1">
            {links.map((l) => (
              <li key={l} className="text-center"><a href={`#${l}`} className={`nav-link block ${active === l ? "text-primary after:w-full" : "text-muted-foreground"}`}>{l}</a></li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3"><ThemeToggle /><Button asChild className="magnetic h-10 px-3 font-extrabold sm:px-4"><a href="#contact"><Roll>Let's Talk</Roll></a></Button></div>
        </div>
      </nav>

      <section id="home" className="relative overflow-hidden bg-background text-foreground px-4 pt-32 pb-8 sm:px-6 md:pt-28 md:pb-16">
        {/* glow moved behind portrait */}
        <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-2 md:gap-10">
          <div className="min-w-0">
            <Tag>Automating Tasks · Saving Hours · Growing Businesses</Tag>
            <h1 className="reveal split mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              <Words text="I Build Smart" base={1300} /><br /><span className="text-primary"><Words text="Automations" base={1510} /></span> <Words text="That" base={1580} /><br /><Words text="Save You Time" base={1650} />
            </h1>
            <p className="reveal mt-6 max-w-md text-muted-foreground" style={{ transitionDelay: "240ms" }}>
              I'm Kenneth Andrew Coronel, an automation specialist. I connect your apps with n8n, Zapier and Make.com so repetitive work runs on its own.
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3" style={{ transitionDelay: "360ms" }}>
              <Button asChild size="lg" className="magnetic h-12 px-6 text-base font-extrabold"><a href="#work"><Roll>View My Work</Roll> <ArrowRight size={18} /></a></Button>
            </div>
          </div>
          <div className="portrait-stage reveal relative mx-auto" style={{ transitionDelay: "200ms" }}>
            <div className="portrait-aura" aria-hidden />
            <img src={portrait.url} alt="Kenneth Andrew Coronel" className="natural-portrait" />
          </div>
        </div>
      </section>

      <ToolsMarquee />

      <section id="services" className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <Tag>What I Do</Tag><Title a="Expertise &" b="Services" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([I, t, d], i) => (
              <div key={t} className="reveal card-hover rounded-xl border border-border bg-card p-6 text-center" style={{ transitionDelay: `${(i % 3) * 100}ms` }}>
                <I className="mx-auto text-primary" size={32} />
                <h3 className="mt-4 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <Tag>My Projects</Tag><Title a="Projects &" b="Automations" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map(([img, w, d, used], i) => {
              
              return (
              <article key={w} className="reveal card-hover flex flex-col overflow-hidden rounded-xl border border-border bg-card" style={{ transitionDelay: `${(i % 3) * 120}ms` }}>
                <div className="flex flex-1 flex-col">
                <Button variant="secondary" type="button" onClick={() => setZoom({ src: img.url, title: w })} className="group relative block aspect-video h-auto w-full overflow-hidden rounded-none p-0" aria-label={`Enlarge ${w} photo`}>
                  <img src={img.url} alt={w} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full border border-primary/40 bg-background/80 px-4 py-2 text-sm font-medium text-primary"><Expand size={16} /> Click to enlarge</span>
                  </span>
                </Button>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">Case {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-lg font-semibold">{w}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tools used</p>
                  <ul className="mb-5 mt-2 flex flex-wrap gap-2" aria-label="Tools used">
                    {used.map((t) => <li key={t} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground">{t}</li>)}
                  </ul>
                  <Button variant="outline" type="button" onClick={() => setOpen(i)} className="mt-auto h-11 self-start gap-1 border-primary/40 text-primary hover:bg-primary/10 hover:text-primary">
                    Read case study <ChevronDown size={16} className="-rotate-90" />
                  </Button>
                </div>
                </div>
              </article>
            ); })}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <Tag>Let's Work</Tag>
            <h2 className="reveal text-3xl font-semibold sm:text-5xl">Let's Build Something <span className="text-primary">Great</span> Together</h2>
            <p className="reveal mt-4 text-muted-foreground">Got a task that eats up your week? Book a free discovery call. We'll walk through your current process, the apps you use, and where automation can save you hours.</p>
            <ul className="mt-8 space-y-3">
              {([[Clock, "Call length", "30 min · Free"], [Globe, "Availability", "Remote · Worldwide"]] as const).map(([Icon, k, v]) => (
                <li key={k} className="reveal grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-card p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary"><Icon size={20} /></span>
                  <div className="min-w-0"><p className="text-xs uppercase tracking-widest text-muted-foreground">{k}</p><p className="font-semibold">{v}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <h3 className="min-w-0 text-lg font-semibold sm:text-xl">Schedule a <span className="text-primary">Discovery Call</span></h3>
              <a href="https://calendly.com/kennethandrewpcoronel/discovery-call" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-1 text-xs uppercase tracking-widest text-primary hover:underline">Open <ExternalLink size={12} aria-hidden="true" /></a>
            </div>
            <div className="beam-frame">
              <div className="beam-inner sm:p-2">
              <iframe
                title="Book a discovery call with Kenneth Andrew Coronel"
                key={theme}
                src={`https://calendly.com/kennethandrewpcoronel/discovery-call?embed_type=Inline&hide_gdpr_banner=1&${theme === "light" ? "background_color=ffffff&text_color=1f1a17&primary_color=e8650a" : "background_color=1a1a1a&text_color=f4f4f4&primary_color=f27a1a"}`}
                className="h-[760px] w-full rounded-lg border-0 bg-background"
                loading="lazy"
              />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto overscroll-contain rounded-lg border-border bg-card p-0 sm:max-w-4xl">
          {open !== null && (() => { const work = works[open]; const cs = caseStudies[open]; if (!work || !cs) return null; const [img, w, d, used] = work; return (
            <div>
              <Button type="button" variant="secondary" onClick={() => setZoom({ src: img.url, title: w })} className="relative flex h-auto w-full flex-col gap-0 whitespace-normal rounded-none p-0 pb-3" aria-label={`Enlarge ${w} photo`}>
                <img src={img.url} alt={w} className="max-h-80 w-full object-contain p-3" />
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary"><Expand size={16} /> Click to enlarge</span>
              </Button>
              <div className="p-4 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Case {String(open + 1).padStart(2, "0")}</p>
                <DialogTitle className="mt-1 text-xl leading-snug font-semibold sm:text-2xl">{w}</DialogTitle>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                <ol className="mt-6 space-y-3">
                  {([[AlertTriangle, "The Problem", cs.problem], [Wrench, "What Is Being Built", cs.build], [TrendingUp, "The Outcome", cs.outcome]] as const).map(([Icon, label, text]) => (
                    <li key={label} className="flex gap-3 rounded-lg border border-border bg-background/60 p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"><Icon size={18} /></span>
                      <div className="min-w-0"><h4 className="text-xs font-semibold uppercase tracking-widest text-primary">{label}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></div>
                    </li>
                  ))}
                </ol>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools used">
                  {used.map((t) => <li key={t} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground">{t}</li>)}
                </ul>
              </div>
            </div>
          ); })()}
        </DialogContent>
      </Dialog>

      <Dialog open={!!zoom} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="photo-lightbox z-[70] max-h-[94dvh] w-[96vw] max-w-none overflow-y-auto rounded-lg sm:max-w-none border-border bg-card p-3">
          <DialogTitle className="min-w-0 px-2 pt-1 pr-10 text-sm leading-snug sm:text-base">{zoom?.title}</DialogTitle>
          {zoom && <img src={zoom.src} alt={zoom.title} className="max-h-[75dvh] w-full rounded-md object-contain" />}
        </DialogContent>
      </Dialog>

      <footer className="bg-background border-t border-border px-4 py-6 text-center text-sm text-muted-foreground">© 2026 Kenneth Andrew Coronel. All rights reserved.</footer>
    </div>
  );
}
