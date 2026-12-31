"""Print the case study of a project page as a PDF in public/docs/.

Every project whose document is labelled "Case study (PDF)" in project-evidence.config.ts is printed from
the same texts as its page. The PDF carries a check number of those texts, and src/test/project-evidence.test.ts
fails when a text was changed and the PDF was not printed again. Other PDFs come from the project's own
document (scripts/project_sync.py).

Run after changing one of those texts:  python scripts/make_case_pdfs.py [--also <folder>]
--also keeps a second copy, for example for the sync tool. Needs Playwright for Python, PyMuPDF and Google Chrome.
"""
import argparse
import hashlib
import html
import json
import shutil
import sys
import tempfile
from pathlib import Path

import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "src" / "config"
PUBLIC = ROOT / "public"
LABEL = "Case study (PDF)"
SITE = "zahidul-islam.com"

STYLE = """
@page{size:A4;margin:15mm 16mm 14mm}
*{box-sizing:border-box;margin:0}
body{font:10.2pt/1.5 Inter,sans-serif;color:#1b241f}
header{display:flex;align-items:center;gap:11px;padding-bottom:11px;border-bottom:1px solid #cbd6c8}
header img{width:38px;height:38px;border-radius:50%}
header b{display:block;font-size:11pt}header span{font-size:8.8pt;color:#51655a}
header em{margin-left:auto;font:8pt "JetBrains Mono";letter-spacing:.1em;color:#285b39;font-style:normal}
.kind{font:7.6pt "JetBrains Mono";letter-spacing:.12em;color:#285b39;margin-top:19px}
h1{font-size:24pt;font-weight:600;letter-spacing:-.035em;line-height:1.12;margin:5px 0 7px}
.lead{font-size:11.6pt;color:#3d4b43}
.facts{font-size:9pt;color:#51655a;margin-top:7px}
.result{margin-top:14px;padding:11px 14px;border-left:3px solid #2f7a4b;background:#eef6ef;font-size:11.4pt;font-weight:500}
h2{font-size:10.6pt;font-weight:650;color:#285b39;margin:15px 0 3px;break-after:avoid}
p+p{margin-top:5px}
table{width:100%;border-collapse:collapse;margin-top:5px;font-size:9.4pt}
th{text-align:left;font-weight:600;color:#51655a;padding:4px 9px 4px 0;border-bottom:1px solid #cbd6c8}
td{vertical-align:top;padding:6px 9px 6px 0;border-bottom:1px solid #e1e8df;width:33.3%}
tr{break-inside:avoid}td:last-child{font-weight:550}
.limit{margin-top:13px;padding-left:12px;border-left:2px solid #cbd6c8;color:#3d4b43}
footer{margin-top:15px;padding-top:8px;border-top:1px solid #cbd6c8;font-size:8.8pt;color:#51655a;display:flex;justify-content:space-between}
a{color:#285b39;text-decoration:none}
"""


def json_after(name, marker):
    """The pure JSON block that follows a marker in one of the config files."""
    text = (CONFIG / name).read_text(encoding="utf-8")
    return json.JSONDecoder().raw_decode(text[text.index(marker) + len(marker):].lstrip())[0]


def paragraphs(text):
    return "".join(f"<p>{html.escape(part)}</p>" for part in text.split("\n\n"))


def page(project, evidence):
    e = html.escape
    engagement = evidence["engagement"]
    client = f" · {e(engagement['client'])}" if engagement.get("client") else ""
    rows = "".join(f"<tr><td>{e(c['problem'])}</td><td>{e(c['fix'])}</td><td>{e(c['result'])}</td></tr>" for c in evidence["challenges"])
    why = f"<h2>Why it is built this way</h2>{paragraphs(project['why'])}" if project.get("why") else ""
    limit = f'<div class="limit"><b>Good to know.</b> {e(project["limit"])}</div>' if project.get("limit") else ""
    link = f"{SITE}/work/{project['id']}"
    fonts = "".join(
        f'@font-face{{font-family:"{family}";src:url({(PUBLIC / "fonts" / file).as_uri()}) format("woff2");font-weight:100 900}}'
        for family, file in (("Inter", "inter-latin.woff2"), ("JetBrains Mono", "jetbrains-mono-latin.woff2")))
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{e(project['name'])}: case study</title>
<style>{fonts}{STYLE}</style></head><body>
<header><img src="{(PUBLIC / 'zahidul-portrait-192.webp').as_uri()}" alt=""><div><b>Zahidul Islam</b><span>Founder of MehZ Solution</span></div><em>CASE STUDY</em></header>
<div class="kind">{e(project['domain'])}</div><h1>{e(project['name'])}</h1><p class="lead">{e(project['summary'])}</p>
<p class="facts">{e(engagement['type'])}{client}. {e(engagement['detail'])}</p>
<div class="result">{e(project['proof'])}</div>
<h2>The problem</h2>{paragraphs(project['problem'])}
<h2>What I built</h2>{paragraphs(project['detail'])}{why}
<h2>Before and after</h2><table><thead><tr><th>Before</th><th>What I changed</th><th>After</th></tr></thead><tbody>{rows}</tbody></table>
{limit}<footer><a href="https://{link}">{link}</a></footer></body></html>"""


def check_number(project, evidence):
    """A short number for the texts of this PDF. The website's test computes the same one from the page."""
    engagement = evidence["engagement"]
    texts = [*(project.get(key, "") for key in ("name", "domain", "summary", "proof", "problem", "detail", "why", "limit")),
             *(engagement.get(key, "") for key in ("type", "client", "detail")),
             *(challenge[key] for challenge in evidence["challenges"] for key in ("problem", "fix", "result"))]
    return hashlib.sha256("\n".join(texts).encode("utf-8")).hexdigest()[:16]


def numbered(data, number):
    with pymupdf.open(stream=data, filetype="pdf") as pdf:
        pdf.set_metadata({**pdf.metadata, "keywords": f"texts {number}"})
        return pdf.tobytes()


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--also", type=Path, help="folder for a second copy")
    also = parser.parse_args().also
    projects = json_after("studio.config.ts", "export const studioProjects = z.array(projectSchema).parse(")
    evidence = json_after("project-evidence.config.ts", "export const projectEvidence = z.record(evidenceSchema).parse(")
    chosen = [p for p in projects if evidence[p["id"]].get("document", {}).get("label") == LABEL]
    if not chosen:
        sys.exit(f'no project has a document labelled "{LABEL}"')
    work = Path(tempfile.mkdtemp(prefix="case-pdfs-"))
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        tab = browser.new_page()
        for project in chosen:
            source = work / f"{project['id']}.html"
            source.write_text(page(project, evidence[project["id"]]), encoding="utf-8")
            tab.goto(source.as_uri())
            tab.evaluate("document.fonts.ready")
            target = PUBLIC / "docs" / evidence[project["id"]]["document"]["file"]
            printed = tab.pdf(prefer_css_page_size=True, print_background=True, tagged=True)
            target.write_bytes(numbered(printed, check_number(project, evidence[project["id"]])))
            if also:
                shutil.copyfile(target, also / target.name)
            print(f"wrote {target.relative_to(ROOT).as_posix()} ({target.stat().st_size // 1024} KB)")
        browser.close()
    shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    main()
