"""Render the client-work concept mockups to public/studio as 1440x960 WebP.

Usage: python scripts/client-covers/build.py [cover-name ...]
Every label and number must match project-evidence.config.ts; sample data is fictional.
"""
import shutil
import sys
import tempfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
PUBLIC = HERE.parent.parent / "public" / "studio"
OUT = Path(tempfile.mkdtemp(prefix="client-covers-"))
BASE = (HERE / "base.css").read_text(encoding="utf-8")
FONTS = '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">'


def page(accent, glow, eyebrow, title, lede, chips, stage, extra_css=""):
    chips_html = "".join(f'<div class="chip"><i></i>{c}</div>' for c in chips)
    return f"""<!doctype html><html><head><meta charset="utf-8">{FONTS}
<style>:root{{--accent:{accent};--glow:{glow};}}{BASE}{extra_css}</style></head>
<body><div class="intro"><div class="eyebrow mono">{eyebrow}</div><h1>{title}</h1><p>{lede}</p></div>
<div class="chips">{chips_html}</div><div class="stage">{stage}</div></body></html>"""


def node(x, y, letter, text, hot=False):
    return f'<div class="node{" hot" if hot else ""}" style="left:{x}px;top:{y}px"><span class="dot">{letter}</span>{text}</div>'


COVERS = {}

# 1. FTM multi-site follow-up -------------------------------------------------
COVERS["ftm-sms-followup-cover"] = page(
    "#7fe3a9", "#1d6b4440", "MESSAGING OPERATIONS", "Multi-Site<br>Follow-up",
    "Routes form leads per site, sends the booking text and stops follow-ups when someone opts out.",
    ["Full booking summary in the text", "Opt-outs end later follow-ups", "Accepted ≠ delivered, tracked apart"],
    f"""
<div class="win" style="left:0;top:20px;width:370px;height:450px">
  <div class="bar"><b></b><b></b><b></b><span>Clinic website · contact form</span></div>
  <div class="pad">
    <div style="font-size:21px;font-weight:600">Book a consultation</div>
    <div class="label" style="margin-top:20px">Name</div><div class="field">Alex Morgan</div>
    <div class="label" style="margin-top:14px">Location</div><div class="field">Location 03 <span style="float:right;color:#7f8c84">▾</span></div>
    <div class="label" style="margin-top:14px">Preferred time</div><div class="field">Tue · 3:00 PM</div>
    <div class="consent"><span class="box">✓</span>I agree to receive text updates</div>
    <div class="cta">Request booking</div>
  </div>
</div>
{node(24, 510, "N", "Route by location", True)}
{node(24, 580, "S", "Log to Google Sheets")}
{node(24, 650, "T", "Send via Twilio", True)}
<div class="connector" style="left:48px;top:470px;height:40px"></div>
<div class="connector" style="left:48px;top:560px;height:20px"></div>
<div class="connector" style="left:48px;top:630px;height:20px"></div>
<div class="glowline" style="left:250px;top:680px;width:200px"></div>
<div class="phone" style="left:440px;top:0">
  <div class="notch"></div>
  <div class="ph-head"><div class="avatar">C</div><div><div style="font-weight:600">Clinic · Location 03</div><div style="font-size:12px;color:#8f9c94">Text message</div></div></div>
  <div class="bubble in">Hi Alex, thanks for booking with Location 03.</div>
  <div class="bubble in summary"><b>Booking summary</b><span>Service</span>Consultation<span>Date</span>Tue, 3:00 PM<span>Location</span>Location 03<span>Text updates</span>Yes</div>
  <div class="bubble in small">Reply STOP to opt out.</div>
  <div class="status-list">
    <div><span class="pill ok">● Accepted</span><span>provider took it</span></div>
    <div><span class="pill warn">● Opted out</span><span>loop stops</span></div>
    <div><span class="pill bad">● Failed</span><span>flagged</span></div>
    <div><span class="pill info">● Unpaired</span><span>held for review</span></div>
  </div>
</div>
""",
    """
.field{margin-top:7px;height:40px;border:1px solid #ffffff1f;border-radius:9px;background:#0b100e;padding:10px 12px;font-size:15px;color:#dfe8e2}
.consent{display:flex;align-items:center;gap:10px;margin-top:18px;font-size:14px;color:#c3ccc6}
.box{width:20px;height:20px;border-radius:5px;background:var(--accent);color:#08100c;display:grid;place-items:center;font-size:13px;font-weight:700}
.cta{margin-top:18px;height:44px;border-radius:10px;background:var(--accent);color:#08100c;font-weight:600;display:grid;place-items:center;font-size:15px}
.phone{position:absolute;width:320px;height:700px;border-radius:46px;background:#0c1210;border:10px solid #1b2320;box-shadow:0 0 0 1px #ffffff1c,0 0 60px #7fe3a933,0 50px 100px #000d;padding:46px 18px 18px}
.notch{position:absolute;top:12px;left:50%;transform:translateX(-50%);width:96px;height:24px;border-radius:14px;background:#000}
.ph-head{display:flex;gap:12px;align-items:center;padding-bottom:14px;border-bottom:1px solid #ffffff12;font-size:15px}
.avatar{width:38px;height:38px;border-radius:50%;background:#1d3a2a;color:var(--accent);display:grid;place-items:center;font-weight:700}
.bubble{margin-top:12px;max-width:86%;padding:11px 14px;border-radius:18px;font-size:14.5px;line-height:1.42}
.bubble.in{background:#1d2622;border-bottom-left-radius:6px;color:#e5ece7}
.bubble.out{margin-left:auto;width:fit-content;background:var(--accent);color:#08100c;border-bottom-right-radius:6px;font-weight:600}
.bubble.small{font-size:13.5px}
.bubble.summary{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;font-size:13.5px}
.bubble.summary b{grid-column:1/-1;color:var(--accent);font-size:12px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:3px}
.bubble.summary span{color:#8f9c94}
.status-list{position:absolute;left:18px;right:18px;bottom:20px;display:grid;gap:8px;padding-top:14px;border-top:1px solid #ffffff12}
.status-list div{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#8f9c94}
""",
)

# 2. Yuktha Wellness ----------------------------------------------------------
COVERS["yuktha-wellness-cover"] = page(
    "#f3a6c8", "#7a2e5236", "GROUNDED HEALTH AI", "Yuktha<br>Wellness",
    "A women's-health assistant that checks for emergencies first, then grounds answers in retrieved material.",
    ["Emergency gate before generation", "Hybrid retrieval + reranking", "Web chat and WhatsApp"],
    """
<div class="win" style="left:0;top:110px;width:480px;height:480px">
  <div class="bar"><b></b><b></b><b></b><span>Yuktha assistant · web chat</span></div>
  <div class="pad">
    <div class="msg me">What can I ask you about?</div>
    <div class="msg ai">
      <div class="who">Assistant</div>
      General women's-health questions, answered from reviewed material. If something sounds urgent, I point you to care first.
    </div>
    <div class="gate"><span class="pill ok">✓ Emergency check · clear</span><span>ran before the answer</span></div>
    <div class="input">Ask a question…<span>➤</span></div>
  </div>
</div>
<div class="win" style="left:510px;top:90px;width:250px;height:520px">
  <div class="bar"><span style="margin:0">Answer pipeline</span></div>
  <div class="steps">
    <div class="step hot"><i>1</i><div><b>Emergency gate</b><small>runs before anything else</small></div></div>
    <div class="step"><i>2</i><div><b>Hybrid retrieval</b><small>dense + keyword search</small></div></div>
    <div class="step"><i>3</i><div><b>Rerank</b><small>best passages first</small></div></div>
    <div class="step"><i>4</i><div><b>Grounding check</b><small>claims must match sources</small></div></div>
    <div class="step"><i>5</i><div><b>Grounded answer</b><small>human review for clinical copy</small></div></div>
  </div>
</div>
""",
    """
.msg{font-size:16px;line-height:1.5;padding:14px 16px;border-radius:16px;margin-bottom:16px}
.msg.me{margin-left:70px;background:color-mix(in srgb,var(--accent) 18%,#141a18);border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-bottom-right-radius:5px}
.msg.ai{margin-right:20px;background:#18201d;border:1px solid #ffffff14;border-bottom-left-radius:5px;color:#dfe8e2}
.who{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-bottom:6px}
.cites{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.cites span{font-size:12.5px;padding:5px 9px;border-radius:7px;background:#0d1311;border:1px solid #ffffff1c;color:#c3ccc6}
.gate{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#8f9c94;padding:12px 14px;border-radius:12px;border:1px solid #ffffff14;background:#0f1513}
.safety{font-size:14px;line-height:1.5;color:#f6d6c8;background:#2a1712;border:1px solid #7d4537;border-radius:12px;padding:12px 14px}
.safety b{display:block;color:#ffb39c;margin-bottom:3px}
.input{position:absolute;left:22px;right:22px;bottom:22px;height:50px;border-radius:12px;border:1px solid #ffffff1f;background:#0b100e;color:#6f7c74;font-size:15px;padding:14px 16px}
.input span{float:right;color:var(--accent)}
.steps{padding:18px;display:grid;gap:12px}
.step{display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:11px;border:1px solid #ffffff14;background:#0f1513}
.step i{font-style:normal;width:26px;height:26px;flex:none;border-radius:7px;display:grid;place-items:center;font-size:13px;font-weight:700;background:#ffffff14;color:#dfe8e2}
.step b{display:block;font-size:15px;font-weight:600}
.step small{display:block;font-size:12.5px;color:#8f9c94;margin-top:3px}
.step.hot{border-color:color-mix(in srgb,var(--accent) 60%,transparent);box-shadow:0 0 30px color-mix(in srgb,var(--accent) 25%,transparent)}
.step.hot i{background:var(--accent);color:#1a0a12}
""",
)

# 3. Campaign operations ------------------------------------------------------
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
posts = [
    [("Selected", "ok"), ("Revision", "warn")],
    [("Approved", "accent-pill"), ("Selected", "ok")],
    [("Ready", "info"), ("Approved", "accent-pill")],
    [("Revision", "warn"), ("Ready", "info")],
    [("Approved", "accent-pill"), ("Selected", "ok")],
]
hues = ["#5c3d2a", "#2f4a3b", "#3b3557", "#2a4656", "#563a3a", "#4a4a2a", "#2c3f53", "#4f3550", "#355045", "#5a4630"]
cols = ""
for i, d in enumerate(days):
    cards = "".join(
        f'<div class="post"><div class="thumb" style="background:linear-gradient(135deg,{hues[(i*2+j)%10]},#141a18)"></div>'
        f'<div class="pl"></div><div class="pl short"></div><span class="pill {k}">{s}</span></div>'
        for j, (s, k) in enumerate(posts[i]))
    cols += f'<div class="col"><div class="day">{d}<span>{12+i}</span></div>{cards}</div>'
COVERS["ftm-social-media-cover"] = page(
    "#f2c46d", "#6b4a1536", "CLIENT AUTOMATION", "Campaign<br>operations",
    "Clients pick and revise posts, the team approves, and approved work is released for publishing.",
    ["Two 50-post live runs passed", "Real-browser calendar approval", "38 of 38 release files in sync"],
    f"""
<div class="win" style="left:0;top:20px;width:760px;height:540px">
  <div class="bar"><b></b><b></b><b></b><span>Client portal · content calendar</span><span style="margin-left:auto" class="pill accent-pill">Week of the 12th</span></div>
  <div class="cal">{cols}</div>
</div>
{node(0, 610, "1", "Client selects")}
{node(196, 610, "2", "Revisions")}
{node(368, 610, "3", "Internal approval", True)}
{node(590, 610, "4", "Released")}
<div class="glowline" style="left:20px;top:592px;width:720px"></div>
""",
    """
.cal{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;padding:18px}
.day{font-size:13px;color:#8f9c94;letter-spacing:.08em;display:flex;justify-content:space-between;padding:0 4px 10px;border-bottom:1px solid #ffffff12;margin-bottom:12px}
.day span{color:#dfe8e2;font-weight:600}
.post{border:1px solid #ffffff17;background:#101614;border-radius:11px;padding:9px;margin-bottom:12px}
.thumb{height:118px;border-radius:7px;margin-bottom:9px;position:relative;overflow:hidden}
.thumb::after{content:"";position:absolute;left:12px;bottom:12px;width:46%;height:8px;border-radius:4px;background:#ffffff40}
.pl{height:8px;border-radius:4px;background:#ffffff17;margin-bottom:6px}
.pl.short{width:60%;margin-bottom:10px}
.post .pill{font-size:12px;padding:4px 9px}
""",
)

# 4. Creator knowledge assistant ---------------------------------------------
vids = "".join(
    f'<div class="vid"><div class="vt" style="background:linear-gradient(135deg,{c},#0f1513)"><span>▶</span><em>{t}</em></div><div class="pl"></div><div class="pl short"></div></div>'
    for c, t in [("#23466b", "12:04"), ("#2d3f63", "03:41"), ("#1e4d5c", "27:15"), ("#34405e", "08:52"), ("#244a52", "16:30")])
COVERS["jwalker-knowledge-assistant-cover"] = page(
    "#8cc6ff", "#1f4a7a3a", "PUBLIC KNOWLEDGE RAG", "Creator<br>Knowledge<br>Assistant",
    "Answers built only from approved public videos, with every source linked back.",
    ["Source-linked answers", "Paid course material excluded", "Scheduled knowledge refresh"],
    f"""
<div class="win" style="left:0;top:20px;width:760px;height:560px">
  <div class="bar"><b></b><b></b><b></b><span>WordPress · Ask the library</span></div>
  <div class="pad">
    <div class="ask">How do I validate an offer before building it?<span>Ask</span></div>
    <div class="ans"><div class="who">Answer · from 5 public videos</div>
      <div class="pl" style="width:96%"></div><div class="pl" style="width:91%"></div><div class="pl" style="width:84%"></div><div class="pl" style="width:58%"></div>
    </div>
    <div class="label" style="margin:18px 0 12px">Sources</div>
    <div class="vids">{vids}</div>
  </div>
</div>
{node(0, 630, "Y", "Approved videos")}
{node(212, 630, "F", "SQLite FTS5", True)}
{node(400, 630, "A", "FastAPI")}
{node(560, 630, "W", "WordPress")}
<div class="glowline" style="left:20px;top:612px;width:720px"></div>
""",
    """
.ask{height:56px;border-radius:12px;border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);background:#0b100e;padding:17px 18px;font-size:17px;box-shadow:0 0 30px color-mix(in srgb,var(--accent) 16%,transparent)}
.ask span{float:right;margin-top:-6px;padding:6px 14px;border-radius:8px;background:var(--accent);color:#06101c;font-weight:600;font-size:14px}
.ans{margin-top:18px;padding:18px;border-radius:12px;background:#121a17;border:1px solid #ffffff14}
.who{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-bottom:14px}
.pl{height:9px;border-radius:5px;background:#ffffff1a;margin-bottom:9px}
.pl.short{width:55%}
.vids{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}
.vt{height:92px;border-radius:9px;position:relative;margin-bottom:9px;border:1px solid #ffffff14}
.vt span{position:absolute;inset:0;display:grid;place-items:center;color:#ffffffcc;font-size:20px}
.vt em{position:absolute;right:6px;bottom:6px;font-style:normal;font-size:11px;background:#000b;padding:2px 6px;border-radius:4px;font-family:"JetBrains Mono",monospace}
""",
)

# 5. SEO operations -----------------------------------------------------------
rows = [
    ("/services/service-a", "Title + description", "Validated", "ok", "Updated"),
    ("/locations/site-04", "Description", "Location fixed", "warn", "Regenerated"),
    ("/services/service-b", "Title", "Validated", "ok", "Updated"),
    ("/about", "Description", "Page missing", "bad", "Flagged"),
    ("/services/service-c", "Title + description", "Queued", "muted", "Pending"),
    ("/locations/site-07", "Title", "Validated", "ok", "Updated"),
]
trs = "".join(f'<tr><td class="mono">{p}</td><td>{f}</td><td><span class="pill {k}">{c}</span></td><td>{r}</td></tr>' for p, f, c, k, r in rows)
COVERS["ftm-seo-automation-cover"] = page(
    "#6fe2d3", "#135a5238", "WORDPRESS AUTOMATION", "SEO<br>Operations",
    "AI metadata jobs that validate every item, land on the right page and recover cleanly.",
    ["Per-item validation and results", "Async jobs with worker health", "12 of 12 recovery criteria passed"],
    f"""
<div class="win" style="left:0;top:20px;width:760px;height:470px">
  <div class="bar"><b></b><b></b><b></b><span>Metadata job · batch 0412</span><span style="margin-left:auto" class="pill accent-pill">Running</span></div>
  <table><thead><tr><th>Page</th><th>Field</th><th>Check</th><th>Result</th></tr></thead><tbody>{trs}</tbody></table>
</div>
<div class="win" style="left:420px;top:520px;width:340px;height:230px">
  <div class="bar"><span style="margin:0">Worker health</span></div>
  <div class="pad kv">
    <div><span>Heartbeat</span><b class="pill ok">Healthy</b></div>
    <div><span>Queue depth</span><b>0</b></div>
    <div><span>Recovery check</span><b class="pill ok">Passed</b></div>
  </div>
</div>
{node(0, 530, "1", "AI drafts copy")}
{node(0, 600, "2", "Industry + location check", True)}
{node(0, 670, "3", "AIOSEO update, verified")}
""",
    """
table{width:100%;border-collapse:collapse;font-size:14.5px}
th{text-align:left;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#7f8c84;font-weight:500;padding:16px 20px 12px;border-bottom:1px solid #ffffff12}
td{padding:15px 20px;border-bottom:1px solid #ffffff0d;color:#dfe8e2;white-space:nowrap}
td.mono{color:#a9b5ad;font-size:13.5px}
.kv{display:grid;gap:16px;font-size:15px}
.kv div{display:flex;justify-content:space-between;align-items:center;color:#a9b5ad}
.kv b{color:#eef3ef;font-weight:600}
""",
)

# 6. Incident response --------------------------------------------------------
tiles = "".join('<div class="tile"><i></i>OK</div>' for _ in range(21))
COVERS["wordpress-incident-response-cover"] = page(
    "#ff9670", "#7a2a153a", "SECURITY ENGINEERING", "Incident<br>Response &amp;<br>Recovery",
    "Trace the persistence, contain it at the source and verify recovery without false assurance.",
    ["Server-wide scope identified", "Source and seeds removed in one pass", "21 checked sites responding"],
    f"""
<div class="win term" style="left:0;top:20px;width:500px;height:520px">
  <div class="bar"><b></b><b></b><b></b><span>incident log</span></div>
  <div class="pad mono">
    <p><em>detect</em> deleted files kept coming back</p>
    <p class="w">! infection beyond the reported sites</p>
    <p><em>trace</em> audit rule captured the writer</p>
    <p class="w">! reinfection seeds located</p>
    <p class="d">→ scope: server-wide</p>
    <p><em>contain</em> source and seeds removed</p>
    <p class="g">✓ removed in one pass</p>
    <p><em>verify</em> public response check</p>
    <p class="g">✓ 21 of 21 checked sites responding</p>
    <p class="d">→ clean rebuild recommended, no all-clear claimed</p>
  </div>
</div>
<div class="win" style="left:530px;top:20px;width:230px;height:520px">
  <div class="bar"><span style="margin:0">Response</span></div>
  <div class="tl">
    <div class="ph done"><i></i><b>Detect</b></div>
    <div class="ph done"><i></i><b>Trace</b></div>
    <div class="ph done hot"><i></i><b>Contain</b></div>
    <div class="ph done"><i></i><b>Remove</b></div>
    <div class="ph done"><i></i><b>Verify</b></div>
  </div>
</div>
<div class="win" style="left:0;top:570px;width:760px;height:180px">
  <div class="bar"><span style="margin:0">Public response check</span><span style="margin-left:auto" class="pill ok">21 / 21</span></div>
  <div class="tiles">{tiles}</div>
</div>
""",
    """
.term .pad{font-size:15px;line-height:1.95}
.term em{font-style:normal;color:var(--accent);margin-right:8px}
.term .w{color:#ffcf8a}.term .g{color:#9ff0bb}.term .d{color:#7f8c84}
.tl{padding:26px 26px;display:grid;gap:30px;position:relative}
.tl::before{content:"";position:absolute;left:36px;top:36px;bottom:40px;width:2px;background:#ffffff1a}
.ph{display:flex;gap:16px;align-items:center;position:relative;font-size:17px}
.ph i{width:24px;height:24px;border-radius:50%;border:2px solid #9ff0bb;background:#13281b;display:grid;place-items:center;font-style:normal;font-size:12px;color:#9ff0bb}
.ph i::before{content:"✓"}
.ph.hot i{color:#2a0f06}
.ph.hot i{border-color:var(--accent);background:var(--accent);box-shadow:0 0 22px var(--accent)}
.tiles{display:grid;grid-template-columns:repeat(11,1fr);gap:9px;padding:18px}
.tile{height:42px;border-radius:7px;border:1px solid #3f7d55;background:#13281b;color:#9ff0bb;font-size:12px;display:flex;align-items:center;justify-content:center;gap:6px;font-family:"JetBrains Mono",monospace}
.tile i{width:6px;height:6px;border-radius:50%;background:#9ff0bb}
""",
)

# 7. Playwright MCP + Cline ---------------------------------------------------
checks = "".join(f'<div class="ck"><span>✓</span>{t}</div>' for t in ["Assertion 1 passed", "Assertion 2 passed", "Assertion 3 passed", "Assertion 4 passed", "Assertion 5 passed"])
COVERS["playwright-cline-integration"] = page(
    "#b9a5ff", "#3d2a7a3a", "SUPERVISED BROWSER AUTOMATION", "Playwright MCP<br>+ Cline",
    "Browser actions on Windows that run only after a person approves each one.",
    ["Human approval per action", "Two local runs · 5 of 5 checks each", "Client acceptance still pending"],
    f"""
<div class="win" style="left:0;top:20px;width:760px;height:560px">
  <div class="bar"><b></b><b></b><b></b><span>Windows · Cline</span></div>
  <div class="split">
    <div class="cline">
      <div class="label">Cline</div>
      <div class="task">Open the test page, fill the form and confirm the result.</div>
      <div class="req">
        <div class="mono rq">browser_click</div>
        <div style="color:#a9b5ad;font-size:14px;margin-top:6px">button “Submit” on the local test page</div>
        <div class="btns"><span class="ap">Approve</span><span class="rj">Reject</span></div>
      </div>
      <div class="note">Nothing runs until approved.</div>
    </div>
    <div class="browser">
      <div class="url mono">localhost · synthetic test page</div>
      <div class="fake"><div class="pl" style="width:60%;height:16px"></div><div class="pl"></div><div class="pl" style="width:80%"></div><div class="fbtn"></div></div>
      <div class="checks">{checks}</div>
    </div>
  </div>
</div>
{node(0, 630, "R", "Restart verified")}
{node(232, 630, "C", "Config restored exactly", True)}
{node(520, 630, "E", "Evidence saved")}
<div class="glowline" style="left:20px;top:612px;width:720px"></div>
""",
    """
.split{display:grid;grid-template-columns:310px 1fr;height:calc(100% - 42px)}
.cline{padding:22px;border-right:1px solid #ffffff12;background:#0d1311}
.task{margin-top:12px;font-size:15.5px;line-height:1.5;padding:14px;border-radius:12px;background:#18201d;border:1px solid #ffffff14}
.req{margin-top:16px;padding:16px;border-radius:12px;border:1px solid color-mix(in srgb,var(--accent) 60%,transparent);background:color-mix(in srgb,var(--accent) 8%,#101614);box-shadow:0 0 36px color-mix(in srgb,var(--accent) 22%,transparent)}
.rq{color:var(--accent);font-size:15px}
.btns{display:flex;gap:10px;margin-top:14px}
.btns span{padding:9px 16px;border-radius:9px;font-size:14px;font-weight:600}
.ap{background:var(--accent);color:#120a24}
.rj{border:1px solid #ffffff2a;color:#dfe8e2}
.note{margin-top:16px;font-size:13.5px;color:#8f9c94}
.browser{padding:20px}
.url{height:36px;border-radius:9px;background:#0b100e;border:1px solid #ffffff17;font-size:13px;color:#8f9c94;padding:10px 14px}
.fake{margin-top:16px;padding:18px;border-radius:12px;background:#121a17;border:1px solid #ffffff12}
.pl{height:9px;border-radius:5px;background:#ffffff1a;margin-bottom:10px}
.fbtn{width:110px;height:32px;border-radius:8px;background:color-mix(in srgb,var(--accent) 55%,#222);margin-top:14px}
.checks{margin-top:16px;display:grid;gap:9px}
.ck{display:flex;gap:10px;align-items:center;font-size:14.5px;color:#dfe8e2}
.ck span{width:22px;height:22px;border-radius:6px;background:#13281b;border:1px solid #3f7d55;color:#9ff0bb;display:grid;place-items:center;font-size:12px}
""",
)


# 8. FTM law firm speed + paid booking ----------------------------------------
# Numbers from the 20 December technical overview: 192 of 196 pages at 90+ on mobile,
# Fees page 66 -> 97, booking page 86 -> 98, Clio matter in ~5 min. The firm stays unnamed.
COVERS["ftm-law-firm-booking-cover"] = page(
    "#8fc8ff", "#1d4d7a40", "LEGAL INTAKE & SPEED", "Law Firm<br>Speed &amp; Booking",
    "A faster WordPress site, and a booking that only exists once the payment clears.",
    ["192 of 196 pages score 90+ on mobile", "Fees page 66 → 97 on mobile", "Clio matter in about 5 minutes"],
    f"""
<div class="win" style="left:0;top:20px;width:400px;height:470px">
  <div class="bar"><b></b><b></b><b></b><span>Law firm website · consultation</span></div>
  <div class="pad">
    <div style="font-size:21px;font-weight:600">Book a consultation</div>
    <div class="label" style="margin-top:20px">Practice area</div><div class="field">Immigration <span style="float:right;color:#7f8c84">▾</span></div>
    <div class="label" style="margin-top:14px">Lawyer</div><div class="field">No preference · earliest free <span style="float:right;color:#7f8c84">▾</span></div>
    <div class="label" style="margin-top:14px">Time</div>
    <div class="slots"><span>10:00 AM</span><span class="on">2:30 PM</span><span>4:00 PM</span></div>
    <div class="cta">Pay and book</div>
  </div>
</div>
<div class="win" style="left:440px;top:20px;width:320px;height:300px">
  <div class="bar"><span style="margin:0">PageSpeed · mobile</span></div>
  <div class="pad scores">
    <div><span>Fees page</span><b><s>66</s> → <em>97</em></b></div>
    <div><span>Contact</span><b><s>81</s> → <em>97</em></b></div>
    <div><span>Blog post</span><b><s>80</s> → <em>98</em></b></div>
    <div><span>Booking page</span><b><s>86</s> → <em>98</em></b></div>
  </div>
</div>
<div class="win" style="left:440px;top:350px;width:320px;height:140px">
  <div class="bar"><span style="margin:0">Payment</span><span style="margin-left:auto" class="pill ok">● Confirmed</span></div>
  <div class="pad" style="font-size:14.5px;color:#a9b5ad">Only a confirmed payment creates the appointment.</div>
</div>
{node(0, 530, "1", "Appointment + Meet link", True)}
{node(0, 600, "2", "CRM card · lawyer as owner")}
{node(0, 670, "3", "Matter opened in Clio", True)}
{node(400, 600, "4", "Retainer signed online → filed")}
<div class="connector" style="left:24px;top:490px;height:40px"></div>
<div class="glowline" style="left:250px;top:625px;width:150px"></div>
""",
    """
.field{margin-top:7px;height:40px;border:1px solid #ffffff1f;border-radius:9px;background:#0b100e;padding:10px 12px;font-size:15px;color:#dfe8e2}
.slots{display:flex;gap:10px;margin-top:8px}
.slots span{flex:1;text-align:center;padding:10px 0;border-radius:9px;border:1px solid #ffffff1f;font-size:14.5px;color:#c3ccc6}
.slots .on{border-color:var(--accent);color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.cta{margin-top:20px;height:44px;border-radius:10px;background:var(--accent);color:#08100c;font-weight:600;display:grid;place-items:center;font-size:15px}
.scores{display:grid;gap:18px;font-size:15px}
.scores div{display:flex;justify-content:space-between;align-items:center;color:#a9b5ad}
.scores b{font-weight:600;color:#eef3ef}
.scores s{color:#f6a08a;text-decoration:none}
.scores em{font-style:normal;color:#9ff0bb}
""",
)


# 9. Client Call Recorder (own tool; numbers from the first real client call, no names) ----
COVERS["client-call-recorder-cover"] = page(
    "#ffb86b", "#7a4a1d40", "CLIENT CALL RECORDING", "Client Call<br>Recorder",
    "One click records both sides of a client call. Both voices end up at the same loudness, checked automatically.",
    ["Voices 24 dB apart → 0.3 dB apart", "Audio and video never leave the PC", "33 of 33 file checks pass"],
    f"""
<div class="win" style="left:0;top:20px;width:760px;height:262px">
  <div class="bar"><b></b><b></b><b></b><span>CHECK.txt · real client call · 47:42</span></div>
  <div class="pad rows mono">
    <div><span>Your voice (microphone)</span><span class="pill warn">QUIET</span><em>speech level -40.5 dB</em></div>
    <div><span>Client voice (computer)</span><span class="pill ok">PASS</span><em>speech level -16.8 dB</em></div>
    <div><span>Screen video</span><span class="pill ok">PASS</span><em>not black</em></div>
    <div><span>Balanced sound</span><span class="pill accent-pill">DONE</span><em>you +20.5 dB · client -3.2 dB</em></div>
  </div>
</div>
<div class="win" style="left:0;top:312px;width:460px;height:276px">
  <div class="bar"><span style="margin:0">Sound tracks in recording.mp4</span></div>
  <div class="pad tracks">
    <div class="on"><b>1</b>Both voices (balanced)<i>default</i></div>
    <div><b>2</b>Original mix</div>
    <div><b>3</b>Microphone (me)</div>
    <div><b>4</b>Computer sound (client)</div>
  </div>
</div>
<div class="win" style="left:490px;top:312px;width:270px;height:276px">
  <div class="bar"><span style="margin:0">Speech level</span></div>
  <div class="pad levels">
    <div class="label">Before</div>
    <div class="lv"><span>You</span><s style="width:28%"></s><em>-41</em></div>
    <div class="lv"><span>Client</span><s style="width:86%"></s><em>-17</em></div>
    <div class="label" style="margin-top:14px">Balanced track</div>
    <div class="lv"><span>You</span><s class="a" style="width:72%"></s><em>-20.2</em></div>
    <div class="lv"><span>Client</span><s class="a" style="width:73%"></s><em>-19.9</em></div>
  </div>
</div>
{node(0, 628, "1", "Start · OBS hidden", True)}
{node(230, 628, "2", "Each voice on its own track")}
{node(0, 700, "3", "Check + balanced track", True)}
{node(282, 700, "4", "Local Whisper transcript")}
<div class="glowline" style="left:200px;top:653px;width:30px"></div>
""",
    """
.rows{display:grid;gap:14px;font-size:15px}
.rows div{display:grid;grid-template-columns:250px 86px 1fr;align-items:center;gap:14px;color:#dfe8e2}
.rows .pill{justify-content:center}
.rows em{font-style:normal;color:#a9b5ad}
.tracks{display:grid;gap:8px;font-size:15.5px}
.tracks div{display:flex;align-items:center;gap:12px;padding:8px 12px;border:1px solid #ffffff1a;border-radius:10px;color:#c3ccc6}
.tracks b{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;background:#ffffff14;font-size:13px}
.tracks .on{border-color:var(--accent);color:#eef3ef;background:color-mix(in srgb,var(--accent) 10%,transparent)}
.tracks .on b{background:var(--accent);color:#08100c}
.tracks i{margin-left:auto;font-style:normal;font-size:12px;color:var(--accent);letter-spacing:.08em;text-transform:uppercase}
.levels{display:grid;gap:9px}
.lv{display:grid;grid-template-columns:52px 1fr 44px;align-items:center;gap:10px;font-size:13.5px;color:#a9b5ad}
.lv s{display:block;height:10px;border-radius:6px;background:#ffffff2a;text-decoration:none}
.lv s.a{background:var(--accent);box-shadow:0 0 12px color-mix(in srgb,var(--accent) 50%,transparent)}
.lv em{font-style:normal;text-align:right;color:#dfe8e2;font-family:"JetBrains Mono",monospace;font-size:12.5px}
""",
)


# 10. Local Business Directory (client and brand unnamed; numbers from the 20 December overview) ----
COVERS["local-business-directory-cover"] = page(
    "#7fd4e8", "#1a5a6e40", "DIRECTORY PLATFORM", "Local Business<br>Directory",
    "Public search, owner dashboards, yearly packages and a staff office, working as one system.",
    ["2,331 automated checks pass", "One request, 5 jobs, 11.5 seconds", "277 → 2,357 pages a second in tests"],
    f"""
<div class="win" style="left:0;top:10px;width:470px;height:430px">
  <div class="bar"><b></b><b></b><b></b><span>Directory · public search</span></div>
  <div class="pad">
    <div class="search"><span>mechanic</span><em>Search</em></div>
    <div class="label" style="margin-top:18px">Automotive · sorted by package</div>
    <div class="biz top"><i>A</i><div><b>Sample Auto Care</b><small>Open now · 4.8 · 31 reviews</small></div><span class="pill accent-pill">Featured</span></div>
    <div class="biz"><i>B</i><div><b>Sample Brake Shop</b><small>Opens 8:00 AM · 4.6 · 18 reviews</small></div><span class="pill muted">Verified</span></div>
    <div class="biz"><i>C</i><div><b>Sample Tire Center</b><small>No reviews yet</small></div><span class="pill muted">Unclaimed</span></div>
  </div>
</div>
<div class="win" style="left:500px;top:10px;width:260px;height:430px">
  <div class="bar"><span style="margin:0">Owner dashboard</span></div>
  <div class="pad">
    <div class="label">Package</div><div class="big">Growth <small>yearly</small></div>
    <div class="label" style="margin-top:20px">Price requests</div>
    <div class="lead"><span>New</span><em>4</em></div>
    <div class="lead"><span>Contacted</span><em>3</em></div>
    <div class="lead"><span>Won</span><em>2</em></div>
    <div class="cta">Edit listing</div>
  </div>
</div>
<div class="win" style="left:0;top:470px;width:760px;height:282px">
  <div class="bar"><span style="margin:0">One price request · saved first, then delivered</span><span style="margin-left:auto" class="pill ok">● All 5 jobs done</span></div>
  <div class="pad jobs">
    <div><span>Email to the business owner</span><u><s style="width:61%"></s></u><em>about 7 s</em></div>
    <div><span>Follow-up started in the CRM</span><u><s style="width:70%"></s></u><em>about 8 s</em></div>
    <div><span>Confirmation to the customer</span><u><s style="width:78%"></s></u><em>about 9 s</em></div>
    <div><span>Copy to the office</span><u><s style="width:78%"></s></u><em>about 9 s</em></div>
    <div><span>Contact card in the CRM</span><u><s style="width:100%"></s></u><em>11.5 s</em></div>
  </div>
</div>
""",
    """
.search{display:flex;justify-content:space-between;align-items:center;height:48px;border:1px solid #ffffff1f;border-radius:11px;background:#0b100e;padding:0 6px 0 16px;font-size:16px;color:#dfe8e2}
.search em{font-style:normal;background:var(--accent);color:#08100c;font-weight:600;font-size:14.5px;padding:9px 16px;border-radius:8px}
.biz{display:flex;align-items:center;gap:13px;margin-top:12px;padding:13px;border:1px solid #ffffff14;border-radius:12px;background:#0f1513}
.biz.top{border-color:color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:0 0 30px color-mix(in srgb,var(--accent) 18%,transparent)}
.biz i{font-style:normal;width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 16%,#141a18);color:var(--accent);font-weight:700}
.biz div{flex:1}.biz b{display:block;font-size:15.5px;font-weight:600}.biz small{display:block;margin-top:3px;font-size:12.5px;color:#8f9c94}
.big{font-size:27px;font-weight:600;margin-top:6px}.big small{font-size:14px;color:#8f9c94;font-weight:400}
.lead{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:10px 13px;border:1px solid #ffffff14;border-radius:10px;font-size:14.5px;color:#c3ccc6}
.lead em{font-style:normal;color:var(--accent);font-weight:600}
.cta{margin-top:22px;height:44px;border-radius:10px;background:var(--accent);color:#08100c;font-weight:600;display:grid;place-items:center;font-size:15px}
.jobs{display:grid;gap:17px;font-size:15px;color:#dfe8e2}
.jobs div{display:grid;grid-template-columns:215px 1fr 78px;align-items:center;gap:16px}
.jobs u{text-decoration:none}.jobs em{font-style:normal;color:#a9b5ad;text-align:right}
.jobs s{display:block;height:11px;border-radius:6px;text-decoration:none;background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 35%,#101614),var(--accent))}
""",
)


# 11. Plumbing Website Previews (own build; sample business, numbers from the 4 December overview) ----
COVERS["plumbing-website-previews-cover"] = page(
    "#5cc8ff", "#17507a40", "LOCAL BUSINESS WEBSITES", "Plumbing<br>Website Previews",
    "Each page is built only from the facts on a business's public listing. No invented promises.",
    ["0 outside requests on load", "528 KB → 218 KB first visit", "Automated WCAG 2.2 AA checks pass"],
    f"""
<div class="phone" style="left:0;top:0">
  <div class="notch"></div>
  <div class="prev">Preview · not the official website</div>
  <div class="hero"><div class="drop"></div><b>Sample Plumbing</b><small>★ 4.5 · 12 reviews on Google</small><small>Open today, 8:00 AM to 5:00 PM</small></div>
  <div class="cta">Call now</div>
  <div class="label" style="margin-top:22px">Write my message</div>
  <div class="opt on">Leaking pipe</div><div class="opt">Blocked drain</div><div class="opt">Something else</div>
  <div class="map">Show the map<small>loads only when you ask</small></div>
</div>
<div class="win" style="left:380px;top:20px;width:380px;height:300px">
  <div class="bar"><b></b><b></b><b></b><span>Facts-only check</span></div>
  <div class="pad chk">
    <div><span>Name, phone, hours, rating</span><span class="pill ok">✓ From listing</span></div>
    <div><span>"Same-day service"</span><span class="pill bad">✕ Refused</span></div>
    <div><span>"90-day warranty"</span><span class="pill bad">✕ Refused</span></div>
    <div><span>Stock photos as their work</span><span class="pill bad">✕ Refused</span></div>
  </div>
</div>
<div class="win" style="left:380px;top:350px;width:380px;height:210px">
  <div class="bar"><span style="margin:0">First visit on a slow phone</span></div>
  <div class="pad chk">
    <div><span>Downloaded</span><b><s>528</s> → <em>218 KB</em></b></div>
    <div><span>Main content shown</span><b><s>3.8</s> → <em>2.3 s</em></b></div>
    <div><span>Outside requests</span><b><em>0</em></b></div>
  </div>
</div>
{node(380, 596, "1", "Public listing", True)}
{node(566, 596, "2", "Facts checked")}
{node(380, 668, "3", "One page per business", True)}
""",
    """
.phone{position:absolute;width:340px;height:720px;border-radius:46px;background:#0c1210;border:10px solid #1b2320;box-shadow:0 0 0 1px #ffffff1c,0 0 60px #5cc8ff33,0 50px 100px #000d;padding:48px 20px 18px}
.notch{position:absolute;top:12px;left:50%;transform:translateX(-50%);width:96px;height:24px;border-radius:14px;background:#000}
.prev{font-size:12.5px;text-align:center;color:#f6d28b;border:1px solid #7a6331;background:#2a2212;border-radius:8px;padding:7px}
.hero{margin-top:14px;padding:20px 18px;border-radius:16px;background:linear-gradient(160deg,#123a57,#0c1c2a);border:1px solid #ffffff14}
.hero b{display:block;font-size:25px;letter-spacing:-.02em;margin-top:12px}.hero small{display:block;font-size:13.5px;color:#b9cbd8;margin-top:7px}
.drop{width:30px;height:30px;background:var(--accent);border-radius:50% 50% 50% 4px;transform:rotate(135deg)}
.cta{margin-top:14px;height:48px;border-radius:12px;background:var(--accent);color:#06121a;font-weight:700;display:grid;place-items:center;font-size:16px}
.opt{margin-top:9px;padding:11px 14px;border-radius:10px;border:1px solid #ffffff1a;font-size:14.5px;color:#c3ccc6}
.opt.on{border-color:var(--accent);color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.map{margin-top:16px;padding:15px;border-radius:12px;border:1px dashed #ffffff2e;text-align:center;font-size:14.5px;color:#dfe8e2}
.map small{display:block;color:#8f9c94;font-size:12px;margin-top:3px}
.chk{display:grid;gap:19px;font-size:14.5px;color:#dfe8e2}
.chk div{display:flex;justify-content:space-between;align-items:center}
.chk b{font-weight:600}.chk s{color:#f6a08a;text-decoration:none}.chk em{font-style:normal;color:#9ff0bb}
""",
)


# 12. Business Connector (own build; sample customer, wording from the live approval page) ----
COVERS["business-connector-cover"] = page(
    "#5fd6a8", "#0f5a4540", "AI INSIDE BUSINESS TOOLS", "Business<br>Connector",
    "Ask Claude about your customers, bookings and payments. You approve every change.",
    ["HubSpot, Google Calendar, Stripe", "Nothing changes before you say yes", "Every step is on one list"],
    f"""
<div class="win" style="left:0;top:0;width:430px;height:352px">
  <div class="bar"><b></b><b></b><b></b><span>Claude</span></div>
  <div class="pad">
    <div class="msg me">What is on my calendar tomorrow?</div>
    <div class="msg ai">Nothing is booked tomorrow.</div>
    <div class="msg me">Book Rahim for Tuesday at 3.</div>
    <div class="msg ai">I sent a request.</div>
  </div>
</div>
<div class="ask">
  <h2>Add a booking?</h2><div class="wait">Waiting for the owner</div>
  <dl><dt>When</dt><dd>Tuesday 22 December, 3:00 PM</dd><dt>Customer</dt><dd>Rahim Uddin</dd><dt>Message to customer</dt><dd>None is sent</dd></dl>
  <div class="btns"><span class="yes">Yes, do it</span><span class="no">No, refuse</span></div>
</div>
<div class="win" style="left:0;top:588px;width:470px;height:180px">
  <div class="bar"><span style="margin:0">Everything that happened</span></div>
  <div class="pad act">
    <div><span>Claude asked to add a booking</span><span class="pill warn">Waiting</span></div>
    <div><span>You approved it</span><span class="pill ok">✓ Done once</span></div>
  </div>
</div>
{node(510, 624, "1", "Claude asks", True)}
{node(510, 694, "2", "You decide", True)}
""",
    """
.msg{padding:11px 15px;border-radius:14px;font-size:15.5px;line-height:1.4;width:fit-content;max-width:88%;margin-top:12px}
.msg:first-child{margin-top:0}
.msg.me{margin-left:auto;background:#1c3a30;color:#e8f6ef}.msg.ai{background:#1b2320;color:#dfe8e2}
.ask{position:absolute;left:170px;top:232px;width:570px;padding:28px 32px 30px;border-radius:18px;background:#fff;color:#14231d;border-top:8px solid #0d5e49;box-shadow:0 0 70px #5fd6a83d,0 50px 100px #000d}
.ask h2{font-size:33px;letter-spacing:-.03em}.wait{margin-top:7px;font-size:16px;font-weight:600;color:#7a4a00}
.ask dl{display:grid;grid-template-columns:auto 1fr;gap:9px 24px;margin-top:18px;font-size:16.5px}
.ask dt{color:#4a5f56}.ask dd{font-weight:600}
.btns{display:flex;gap:14px;margin-top:22px}.btns span{padding:12px 24px;border-radius:10px;font-size:17px;font-weight:700;border:2px solid #0d5e49}
.yes{background:#0d5e49;color:#fff}.btns .no{border-color:#84958d;color:#14231d}
.act{display:grid;gap:14px;font-size:15.5px;color:#dfe8e2}.act div{display:flex;justify-content:space-between;align-items:center}
""",
)


def main(only=None):
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        pg = browser.new_page(viewport={"width": 1440, "height": 960}, device_scale_factor=1)
        for name, html in COVERS.items():
            if only and name not in only:
                continue
            (OUT / f"{name}.html").write_text(html, encoding="utf-8")
            pg.goto((OUT / f"{name}.html").as_uri())
            pg.wait_for_load_state("networkidle")
            pg.evaluate("document.fonts.ready")
            png = OUT / f"{name}.png"
            pg.screenshot(path=str(png))
            Image.open(png).convert("RGB").save(PUBLIC / f"{name}.webp", "WEBP", quality=88, method=6)
            print("rendered", name)
        browser.close()
    shutil.rmtree(OUT, ignore_errors=True)


if __name__ == "__main__":
    main(sys.argv[1:] or None)
