// ------------------------------------------------------------
// Project data: edit here. Add `demo`, `code`, `video` links once
// each project is deployed / on GitHub / recorded on Loom.
// ------------------------------------------------------------
const PROJECTS = [
  {
    name: "DocChat",
    tagline: "Chat with your documents",
    problem:
      "Teams lose hours digging through PDFs and wikis. DocChat lets anyone upload documents and ask questions in plain English, and every answer links back to the exact page it came from.",
    highlights: [
      "Retrieval-augmented generation on AWS Bedrock (Titan embeddings + Amazon Nova or Claude)",
      "Streaming answers with clickable citations to file and page",
      "PostgreSQL + pgvector, or a zero-setup store for demos",
      "Four layers of cost guardrails, from token caps to an AWS kill switch",
      "32 automated tests, including streaming over a real socket",
    ],
    stack: ["AWS Bedrock", "Node.js", "TypeScript", "React", "pgvector", "SSE"],
    mock: "rag",
    demo: "https://docchat-demo-3gsn.onrender.com",
    code: "https://github.com/ShubhamGaur-277/docchat",
    video: "",
  },
  {
    name: "OpsPilot",
    tagline: "An AI agent for support teams",
    problem:
      "Support teams triage the same tickets all day. OpsPilot reads each ticket, looks up the customer, checks policy, routes it and drafts the reply, and it asks a human before anything risky like a refund.",
    highlights: [
      "Tool-using agent: CRM lookup, knowledge-base search, tagging, routing, reply drafting",
      "Human-in-the-loop approval and hard limits for risky actions",
      "Live timeline of every step, so the AI is never a black box",
      "AWS Bedrock tool use, plus an offline mode for demos and tests",
    ],
    stack: ["AI agents", "AWS Bedrock", "Node.js", "TypeScript", "React"],
    mock: "agent",
    demo: "https://opspilot-demo-1h8z.onrender.com",
    code: "https://github.com/ShubhamGaur-277/opspilot",
    video: "",
  },
  {
    name: "LaunchKit",
    tagline: "A production-ready SaaS foundation",
    problem:
      "Every MVP needs the same foundation: accounts, teams, billing and an admin view. LaunchKit is a complete, tested base I adapt for clients, so their budget goes into the features that make them different.",
    highlights: [
      "Secure auth: sessions, CSRF protection, rate limiting, password reset",
      "Organizations, invites and role-based access",
      "Stripe subscriptions with webhooks and plan limits",
      "Admin dashboard, Docker, CI, and a one-click demo account",
    ],
    stack: ["PostgreSQL", "Node.js", "React", "Stripe", "Docker", "GitHub Actions"],
    mock: "saas",
    demo: "https://launchkit-demo.onrender.com",
    code: "https://github.com/ShubhamGaur-277/launchkit",
    video: "",
  },
];

// ---------- Small DOM helper ----------
function h(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v; // only used with static strings below
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) if (c) node.append(c);
  return node;
}

// ---------- Product mockups (static, decorative) ----------
const MOCKS = {
  rag: `
    <div class="mock" aria-hidden="true">
      <div class="mock-bar"><i></i><i></i><i></i></div>
      <div class="mock-body">
        <div class="m-q">Summarise the security policy</div>
        <div class="m-a">Data is encrypted at rest with AES-256<sup>1</sup> and all access requires MFA<sup>2</sup>.</div>
        <div class="m-src"><span class="m-badge acc">1 security.pdf · p.3</span><span class="m-badge acc">2 handbook.md · p.1</span></div>
        <div class="m-row"><span class="t">security.pdf</span><span class="m-badge">12 pages</span><span class="m-badge ok">indexed</span></div>
        <div class="m-row"><span class="t">handbook.md</span><span class="m-badge">1 page</span><span class="m-badge ok">indexed</span></div>
      </div>
    </div>`,
  agent: `
    <div class="mock" aria-hidden="true">
      <div class="mock-bar"><i></i><i></i><i></i></div>
      <div class="mock-body">
        <div class="m-row"><span class="t">#1042 · Charged twice this month</span><span class="m-badge hi">high</span></div>
        <div class="m-step"><span class="n">1</span><code>lookup_customer</code><span class="m-badge ok">Pro plan</span></div>
        <div class="m-step"><span class="n">2</span><code>search_knowledge_base</code><span class="m-badge ok">refund policy</span></div>
        <div class="m-step"><span class="n">3</span><code>assign_ticket</code><span class="m-badge">billing</span></div>
        <div class="m-approve"><span>Refund $49.00?</span><span class="b">Approve</span></div>
      </div>
    </div>`,
  saas: `
    <div class="mock" aria-hidden="true">
      <div class="mock-bar"><i></i><i></i><i></i></div>
      <div class="mock-body">
        <div class="m-stats">
          <div class="m-stat"><p>MRR</p><b>$4.2k</b></div>
          <div class="m-stat"><p>Teams</p><b>38</b></div>
          <div class="m-stat"><p>Churn</p><b>1.8%</b></div>
        </div>
        <div class="m-chart"><i style="height:30%"></i><i style="height:42%"></i><i style="height:38%"></i><i style="height:55%"></i><i style="height:61%"></i><i style="height:72%"></i><i style="height:80%"></i><i style="height:94%"></i></div>
        <div class="m-row m-plan"><span class="t">Acme Inc · 6 members</span><span class="m-badge acc">Team plan</span></div>
      </div>
    </div>`,
};

function renderProject(p, i) {
  const visual = h("div", { class: "p-visual", html: MOCKS[p.mock] ?? "" });

  const links = h("div", { class: "p-links" });
  if (p.demo) links.append(h("a", { class: "btn btn-primary btn-sm", href: p.demo, target: "_blank", rel: "noopener", text: "Live demo ↗" }));
  if (p.video) links.append(h("a", { class: "btn btn-ghost btn-sm", href: p.video, target: "_blank", rel: "noopener", text: "Watch 2-min demo" }));
  if (p.code) links.append(h("a", { class: "btn btn-ghost btn-sm", href: p.code, target: "_blank", rel: "noopener", text: "Source code" }));
  if (!links.childElementCount) links.append(h("span", { class: "soon", text: "Live demo & source code coming soon" }));

  return h("article", { class: "project reveal" }, [
    visual,
    h("div", { class: "p-body" }, [
      h("p", { class: "p-index", text: `0${i + 1} / 0${PROJECTS.length}` }),
      h("h3", { text: p.name }),
      h("p", { class: "p-tagline", text: p.tagline }),
      h("p", { class: "p-problem", text: p.problem }),
      h("ul", { class: "p-list" }, p.highlights.map((t) => h("li", { text: t }))),
      h("div", { class: "chips" }, p.stack.map((s) => h("span", { text: s }))),
      links,
    ]),
  ]);
}

document.getElementById("projects").append(...PROJECTS.map(renderProject));
document.getElementById("year").textContent = String(new Date().getFullYear());

// ---------- Theme: system default, remembered per visitor ----------
const root = document.documentElement;
function storedTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}
function applyTheme(theme) {
  if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  else delete root.dataset.theme;
}
applyTheme(storedTheme() ?? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch { /* storage unavailable: theme still applies */ }
});

// ---------- Nav background after scrolling ----------
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// ---------- Reveal on scroll ----------
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealables = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealables.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  revealables.forEach((el) => io.observe(el));
}

// ---------- Hero: type out the AI answer, then reveal sources ----------
(function typeHeroAnswer() {
  const target = document.getElementById("typed");
  const sources = document.querySelector(".hero .sources");
  if (!target || reduceMotion) return;
  const fullHtml = target.innerHTML;
  // Split into tags and characters so <strong>/<sup> stay intact while typing.
  const tokens = fullHtml.match(/<[^>]+>|[^<]/g) ?? [];
  let i = 0;
  let out = "";
  target.innerHTML = "";
  target.classList.add("caret");
  sources?.classList.add("hidden");
  const tick = () => {
    // Advance through any tags instantly, then one visible character.
    while (i < tokens.length && tokens[i].startsWith("<")) out += tokens[i++];
    if (i < tokens.length) out += tokens[i++];
    target.innerHTML = out;
    if (i < tokens.length) setTimeout(tick, 18 + Math.random() * 22);
    else {
      target.classList.remove("caret");
      sources?.classList.remove("hidden");
    }
  };
  setTimeout(tick, 700);
})();
