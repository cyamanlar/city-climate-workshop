#!/usr/bin/env python3
"""Kent ve İklim Atölyesi öğrenci sitesini derler. / Builds the student site.

Kullanım / Usage:  pip install markdown && python ogrenci/build.py
Kaynaklar bu klasördedir, çıktı ../docs klasörüne yazılır.
Sources live in this folder, output goes to ../docs.
"""
import html, json, re, runpy, shutil
from pathlib import Path
import markdown

SRC = Path(__file__).resolve().parent
OUT = SRC.parent / "docs"
# Telif sahibi tek yerden değişir. LICENSE, LICENSE-CONTENT.md, README ve about.md içini de değiştir.
# The copyright holder is set here. Also change LICENSE, LICENSE-CONTENT.md, README and about.md.
OWNER, YEAR, SITE = "cyamanlar", 2026, "https://cyamanlar.github.io/city-climate-workshop/"
COPY = f"© {YEAR} {OWNER}"
VERSION, CHECKED = "1.3.0", {"tr": "26 Aralık 2026", "en": "26 December 2026"}
MARKLINE = f'{COPY} · <a href="https://github.com/{OWNER}/city-climate-workshop">github.com/{OWNER}/city-climate-workshop</a> · CC BY 4.0 (metin / text), MIT (kod / code) · city-climate-workshop v{VERSION}'
LANGS = ("tr", "en")
# Konular ve dosya adları. Yeni konu eklemek için buraya bir satır yaz, sonra aynı adla kaynakları ekle.
# Topics and file names. To add a topic, add a line here and then add sources with the same name.
SLUG = {1: "city-and-municipality", 2: "services-and-decisions", 3: "budget-and-finance", 4: "climate-plan"}
QUIZ = runpy.run_path(str(SRC / "quiz/quiz.py"))["Q"]
TERMS = runpy.run_path(str(SRC / "content/glossary.py"))["TERMS"]
SVG_LABELS = {"Kent silueti, ortada bayraklı bir belediye binası ve önünde yol": "City skyline with a town hall and flag in the middle and a road in front"}

UI = {
 "tr": dict(brand="Kent ve İklim Atölyesi", skip="İçeriğe geç", home="Ana sayfa", glossary="Sözlük", teachers="Öğretmenler", about="Hakkında", accessibility="Erişilebilirlik", statement="Erişilebilirlik beyanı", langlabel="Sayfa dili", menu="Ana menü",
   topic="Konu", level="Düzeyini seç", all="Hepsi", lise="Lise", uni="Üniversite", goals="Bu konunun sonunda", toc="Bu sayfada", read="Konuyu oku", slides="Sunum", game="Oyun", prev="Önceki", next="Sonraki",
   notes="Anlatım notları", showall="Tümünü göster", answer="Yanıtı göster", nojs="Test için tarayıcında JavaScript açık olmalı.", play="Oyunu aç", back="Konuya dön",
   foot="Kent ve İklim Atölyesi, eğitim amaçlı hazırlanmış bağımsız ve ücretsiz bir kaynaktır. Hiçbir kurumun resmi yayını değildir, hiçbir kurumla resmi bağı yoktur. İçerik yapay zekâ desteğiyle hazırlandı. Başlıca kanunlar {d} tarihinde kontrol edildi, bir hukukçu okumadı. Hukuki görüş yerine geçmez.",
   priv="Bu site ad, e-posta ya da konum istemez ve veri göndermez. Test yanıtların ve görünüm ayarların yalnızca bu cihazda durur.", wipe="Bu cihazdaki kayıtlarımı sil", lic="Bu sitedeki özgün metin, soru, slayt, görsel ve oyunların telif hakkı sahibi: {o}. Metin ve görseller CC BY 4.0, kod MIT lisansıyla paylaşılır. Kullanırken bu adı ve site adresini yaz.", ver="Sürüm",
   search="Terim ara", terms="terim", slidenav="Slayt denetimleri"),
 "en": dict(brand="City and Climate Workshop", skip="Skip to content", home="Home", glossary="Glossary", teachers="Teachers", about="About", accessibility="Accessibility", statement="Accessibility statement", langlabel="Page language", menu="Main menu",
   topic="Topic", level="Choose your level", all="All", lise="High school", uni="University", goals="By the end of this topic you", toc="On this page", read="Read the topic", slides="Slides", game="Game", prev="Previous", next="Next",
   notes="Speaker notes", showall="Show all", answer="Show answer", nojs="The test needs JavaScript in your browser.", play="Open the game", back="Back to the topic",
   foot="City and Climate Workshop is an independent and free resource made for education. It is not an official publication of any institution and has no official link to one. The content was prepared with the help of AI. The main laws were checked on {d}. No lawyer has read the course. This is not legal advice. English texts are teaching summaries, not official translations.",
   priv="This site asks for no name, email or location and sends no data. Your test answers and display settings stay on this device only.", wipe="Delete my records on this device", lic="Copyright holder of the original texts, questions, slides, pictures and games on this site: {o}. Texts and pictures are shared under CC BY 4.0, code under MIT. When you use them, give this name and the site address.", ver="Version",
   search="Search for a term", terms="terms", slidenav="Slide controls"),
}


def check_quiz():
    """En uzun ya da en kısa şıkkı seçmek işe yaramasın. / Option length must not give the answer away."""
    err = []
    for li, l in ((4, "tr"), (5, "en")):
        for n in QUIZ:
            for t in ("pre", "post"):
                items = [q for q in QUIZ[n] if q[0] == t]
                size = [[len(o) for o in q[li][1:4]] for q in items]
                name = f"{l} {n} {t}"
                err += [f"{name} {i}: şık uzunlukları çok farklı / option lengths differ too much {s}" for i, s in enumerate(size, 1) if max(s) - min(s) > max(8, .3 * max(s))]
                if sum(s[0] > max(s[1:]) for s in size) > len(items) * .4:
                    err.append(f"{name}: doğru yanıt çok sık en uzun şık / the correct answer is the longest too often")
                if sum(s[0] < min(s[1:]) for s in size) > len(items) * .5:
                    err.append(f"{name}: doğru yanıt çok sık en kısa şık / the correct answer is the shortest too often")
    for n in QUIZ:
        post = {q[1] for q in QUIZ[n] if q[0] == "post"}
        if post != {f"{n}.{k}" for k in (1, 2, 3, 4)}:
            err.append(f"{n}: son test dört kazanımı da ölçmeli / the final test must cover all four outcomes: {sorted(post)}")
    if err:
        raise SystemExit("\n".join(err))


def pick(text, lang):
    """⟦Türkçe¦English⟧ -> seçilen dil"""
    out = re.sub(r"⟦([^¦⟧]*)¦([^⟧]*)⟧", lambda m: m[1 if lang == "tr" else 2], text)
    assert not re.search("[⟦¦⟧]", out), re.search(".{40}[⟦¦⟧].{40}", out, re.S)
    return out


def a11y(label, up="../", extra=""):
    """Erişilebilirlik düğmesi: sayfadaki ilk öge. / The accessibility button: first item on every page."""
    return f'''<div id="a11y" role="region" aria-label="{re.sub("<[^>]+>", "", label)}"{extra} hidden><div class="wrap"><button type="button" aria-expanded="false" aria-controls="a11y-panel">{label}</button><div id="a11y-panel" hidden></div></div></div>
<script src="{up}assets/a11y.js"></script>
'''


def page(lang, name, title, desc, body, current="", scripts="", css=""):
    u, o = UI[lang], "en" if lang == "tr" else "tr"
    cur = lambda n: ' aria-current="page"' if n == current else ""
    nav = "".join(f'<a href="{SLUG[n]}.html"{cur(n)}>{META[n, lang][0]["menu"]}</a>' for n in SLUG)
    nav += "".join(f'<a href="{f}.html"{cur(f)}>{u[f]}</a>' for f in ("glossary", "teachers", "about"))
    langs = "".join(f'<a href="{"" if l == lang else "../" + l + "/"}{name}" hreflang="{l}" lang="{l}" title="{t}"' + (' aria-current="true"' if l == lang else " data-swap") + f'>{l.upper()}</a>' for l, t in (("tr", "Türkçe"), ("en", "English")))
    doc = f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}{"" if name == "index.html" else " | " + u["brand"]}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="author" content="{OWNER}">
<meta name="copyright" content="{COPY}">
<link rel="license" href="https://creativecommons.org/licenses/by/4.0/">
<link rel="alternate" hreflang="{o}" href="../{o}/{name}">
<link rel="icon" href="../assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../assets/site.css">{css}
<script>try{{var l=JSON.parse(localStorage.getItem('ba-level'));if(l)document.documentElement.dataset.level=l}}catch(e){{}}</script>
</head>
<body>
{a11y(u['accessibility'])}<a class="skip" href="#main">{u["skip"]}</a>
<header class="top"><div class="wrap"><a class="brand" href="index.html">{u["brand"]}</a><nav aria-label="{u["menu"]}">{nav}</nav><div class="seg lang" role="group" aria-label="{u["langlabel"]}">{langs}</div></div></header>
<main id="main"><div class="wrap">
{body}
</div></main>
<footer><div class="wrap"><p>{u["foot"].format(d=CHECKED[lang])}</p><p>{u["priv"]} <button id="wipe" type="button">{u["wipe"]}</button></p><p class="cr"><strong>{COPY}.</strong> {u["lic"].format(o=OWNER)} <a href="about.html">{u["about"]}</a>. <a href="accessibility.html">{u["statement"]}</a>.</p><p class="cr">{MARKLINE}</p></div></footer>
<script src="../assets/site.js"></script>{scripts}
</body>
</html>
"""
    (OUT / lang / name).write_text(doc, encoding="utf-8")


def picker(lang):
    u = UI[lang]
    return f'<div class="pick"><b>{u["level"]}</b><div class="seg" role="group" aria-label="{u["level"]}">' + "".join(f'<button type="button" data-lv="{v}">{u[k]}</button>' for v, k in (("", "all"), ("lise", "lise"), ("uni", "uni"))) + "</div></div>"


# ---- Slaytlar / Slides ----
SEG = re.compile(r"<(p|h1|h2|h3|th|td|aside)\b([^>]*)>(.*?)</\1>", re.S)


def en_number(s):
    if re.fullmatch(r"\d+,\d+", s):   # yalnızca ondalık sayı / a decimal number alone
        return s.replace(",", ".")
    s = re.sub(r"%(\d+),(\d+)", r"\1.\2%", s)
    s = re.sub(r"%(\d+)", r"\1%", s)
    return re.sub(r"\b(\d{1,3})\.(\d{3})\b", r"\1,\2", s)


TIGHT = {(3, "pay", "en"), (3, "menu", "en")}   # uzun İngilizce tablolar / long English tables


def load_deck(n, lang):
    t = (SRC / f"slides/tr/{SLUG[n]}.html").read_text(encoding="utf-8")
    if lang == "en":
        m = json.loads((SRC / f"slides/en/{SLUG[n]}.json").read_text(encoding="utf-8"))

        def sub(g):
            k = g[3].strip()
            if k not in m and re.search(r"[A-Za-zÇĞİÖŞÜçğıöşü]", re.sub("<[^>]+>", "", k)):
                raise SystemExit(f"{SLUG[n]}: çevirisi eksik / missing translation: {k[:80]}")
            return f"<{g[1]}{g[2]}>{m.get(k) or en_number(k)}</{g[1]}>"
        t = SEG.sub(sub, t).replace(' lang="en"', ' lang="tr"')
        for a, b in SVG_LABELS.items():
            t = t.replace(f'aria-label="{a}"', f'aria-label="{b}"')

    def svg(g):
        tag, w, h = g[0], re.search(r' width="(\d+)"', g[0]), re.search(r' height="(\d+)"', g[0])
        if w and h:
            tag = tag.replace(w[0], "", 1).replace(h[0], "", 1)
            size = f"width:{w[1]}px;height:{h[1]}px"
            tag = tag.replace('style="', f'style="{size};', 1) if 'style="' in tag else tag[:-1] + f' style="{size}">'
        return tag.replace("aria-label", 'role="img" aria-label')
    t = re.sub(r"<svg [^>]*>", svg, t)
    t = re.sub(r'(class="node[^"]*" style="[^"]*)height:', r"\1min-height:", t)

    def table(g):   # telefonda satırlar karta döner, başlıklar data-l ile gelir / rows become cards on phones
        th = [re.sub("<[^>]+>", "", x) for x in re.findall(r"<th[^>]*>(.*?)</th>", g[0], re.S)]

        def row(r):
            c = iter(th)
            label = lambda x: html.escape(x if x.endswith("?") else x + ":")
            return re.sub("<td>", lambda _: f'<td data-l="{label(next(c))}">', r[0])
        return re.sub(r"<tr>.*?</tr>", row, g[0], flags=re.S)
    t = re.sub(r"<table>.*?</table>", table, t, flags=re.S)
    t = re.sub(r'style="[^"]*"', lambda s: re.sub(r"(\d+)px", r"calc(\1*var(--u))", s[0]), t)
    out = []
    for i, cls, body in re.findall(r'<section id="(\w+)"\s+class="(\w*)">(.*?)</section>', t, re.S):
        note = re.search(r"<aside>(.*?)</aside>", body, re.S)
        body = re.sub(r"<aside>.*?</aside>", "", body, flags=re.S)
        body = re.sub(r'<div class="q">(<h3>.*?</h3>)(<p>.*?</p>)</div>', rf'<details class="q"><summary>\1<span>{UI[lang]["answer"]}</span></summary>\2</details>', body, flags=re.S)
        body = body.replace("<h3>", '<h3 class="h3">').replace("<h2>", '<h2 class="h2">')
        if (n, i, lang) in TIGHT:
            cls += " tight"
        out.append(dict(id=i, cls=cls, body=body.strip(), note=note[1].strip() if note else ""))
    return out


DECKS = {(n, l): load_deck(n, l) for n in SLUG for l in LANGS}


# Slaytta görünen imza. Ekran okuyucu her slaytta yinelemesin, künye sayfanın altında yazıyor.
# Visible mark on slides. Hidden from screen readers, because the footer already says it.
MARK = f'<p class="wm" aria-hidden="true">{COPY}</p>'


def figure(n, lang, sid):
    s = next(x for x in DECKS[n, lang] if x["id"] == sid)
    b = re.sub(r"<(/?)h3", r"<\1h4", s["body"])
    b = re.sub(r"<(/?)h2", r"<\1h3", b)
    return f'<div class="slide"><section class="{s["cls"]}">{b}{MARK}</section></div>'


# ---- Konular / Topics ----
MD = lambda t: re.sub(r"<table>.*?</table>", lambda m: f'<div class="tw" tabindex="0">{m[0]}</div>', markdown.markdown(t, extensions=["tables", "sane_lists"]), flags=re.S)


def blocks(text, lang, sub=lambda k, a: ""):
    """:::uni / :::lise / :::note, S-Y çiftleri ve {{yer tutucu}} satırları"""
    u, out, buf = UI[lang], [], []

    def flush():
        if buf and "".join(buf).strip():
            out.append(MD("\n".join(buf)))
        buf.clear()
    lines = text.split("\n")
    i = 0
    while i < len(lines):
        l = lines[i]
        if m := re.match(r":::(uni|lise|note)$", l):
            flush()
            j = lines.index(":::", i + 1)
            inner = blocks("\n".join(lines[i + 1:j]), lang, sub)
            out.append(f'<div class="note">{inner}</div>' if m[1] == "note" else f'<div class="lv {m[1]}"><p class="lvt">{u[m[1]]}</p>{inner}</div>')
            i = j
        elif m := re.match(r"\{\{(\w+)(?::(\w+))?\}\}$", l):
            flush()
            out.append(sub(m[1], m[2]))
        elif l.startswith("Q: "):
            flush()
            assert lines[i + 1].startswith("A: "), l
            out.append(f'<details class="qa"><summary>{MD(l[3:])[3:-4]}</summary>{MD(lines[i + 1][3:])}</details>')
            i += 1
        else:
            buf.append(l)
        i += 1
    flush()
    return "\n".join(out)


def head(path):
    h, body = path.read_text(encoding="utf-8").split("\n---\n", 1)
    meta = {"o": []}
    for l in h.split("\n"):
        k, v = l.split(": ", 1)
        meta["o"].append(v) if k == "o" else meta.__setitem__(k, v)
    return meta, body


GAMES = {(n, l): head(SRC / f"games/{SLUG[n]}.html") for n in SLUG for l in LANGS}
META = {(n, l): head(SRC / f"content/{l}/{SLUG[n]}.md") for n in SLUG for l in LANGS}


def chapter(n, lang):
    u, (m, body) = UI[lang], META[n, lang]

    def sub(k, a):
        if k == "figure":
            return figure(n, lang, a)
        if k in ("pretest", "posttest"):
            return f'<div class="quiz" id="q-{k[:-4]}"><noscript>{u["nojs"]}</noscript></div>'
        if k == "game":
            g = GAMES[n, lang][0]
            return f'<div class="box"><h3>{pick(g["title"], lang)}</h3><p>{pick(g["lead"], lang)}</p><a class="btn" href="{SLUG[n]}-game.html">{u["play"]}</a></div>'
        raise SystemExit(f"bilinmeyen yer tutucu: {k}")
    h = blocks(body, lang, sub)
    c, toc = [0], []

    def hid(g):
        c[0] += 1
        toc.append((f"s{c[0]}", re.sub("<[^>]+>", "", g[1])))
        return f'<h2 id="s{c[0]}">{g[1]}</h2>'
    h = re.sub(r"<h2>(.*?)</h2>", hid, h)
    data = {"ch": n, "title": m["title"], **{t: [(q[5] if lang == "en" else q[4]) + [q[3] if lang == "en" else q[2]] for q in QUIZ[n] if q[0] == t] for t in ("pre", "post")}}
    prv = f'<a class="btn alt" href="{SLUG[n-1]}.html">{u["prev"]}: {META[n-1, lang][0]["title"]}</a>' if n > 1 else f'<a class="btn alt" href="index.html">{u["home"]}</a>'
    nxt = f'<a class="btn" href="{SLUG[n+1]}.html">{u["next"]}: {META[n+1, lang][0]["title"]}</a>' if n + 1 in SLUG else f'<a class="btn" href="glossary.html">{u["glossary"]}</a>'
    b = f"""<article class="prose"><h1>{m["title"]}</h1><p class="lead">{m["lead"]}</p>
<div class="row"><a class="btn" href="{SLUG[n]}-slides.html">{u["slides"]}</a><a class="btn" href="{SLUG[n]}-game.html">{u["game"]}: {pick(GAMES[n, lang][0]["title"], lang)}</a><span class="mut">{m["time"]}</span></div>
{picker(lang)}
<div class="cols goals"><div class="box"><h2>{u["goals"]}</h2><ul>{"".join(f"<li>{o}</li>" for o in m["o"])}</ul></div><nav class="box" aria-label="{u["toc"]}"><h2>{u["toc"]}</h2><ol class="toc">{"".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in toc)}</ol></nav></div>
{h}</article>
<div class="pn">{prv}{nxt}</div>"""
    js = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
    b += f'\n<script type="application/json" id="quizdata">{js}</script>'
    page(lang, f"{SLUG[n]}.html", m["title"], m["lead"], b, n)


def slides(n, lang):
    u, D, m = UI[lang], DECKS[n, lang], META[n, lang][0]
    s = ""
    for i, x in enumerate(D, 1):
        s += f'<div class="slidebox" id="{x["id"]}"><div class="slide"><section class="{x["cls"]}">{x["body"]}' + ("" if x["cls"] == "cover" else f'<p class="num">{i}/{len(D)}</p>') + MARK + "</section></div>" + (f'<div class="note sn" hidden><p>{x["note"]}</p></div>' if x["note"] else "") + "</div>\n"
    b = f"""<div class="sbar" id="bar" role="group" aria-label="{u["slidenav"]}" hidden><button class="btn step1" id="prev" type="button">{u["prev"]}</button><output class="step1" id="pos" aria-live="polite"></output><button class="btn step1" id="next" type="button">{u["next"]}</button><button class="btn alt" id="notes" type="button" aria-pressed="false">{u["notes"]}</button><button class="btn alt" id="all" type="button">{u["showall"]}</button><a class="btn alt" href="{SLUG[n]}.html">{u["read"]}</a><a class="btn alt" href="{SLUG[n]}-game.html">{u["game"]}</a></div>
<div id="deck">{s}</div>"""
    page(lang, f"{SLUG[n]}-slides.html", f'{u["slides"]}: {m["title"]}', m["lead"], b, n)


def game(n, lang):
    u, (m, body) = UI[lang], GAMES[n, lang]
    t, lead, body = pick(m["title"], lang), pick(m["lead"], lang), pick(body, lang)
    play, after = body.split("<!--after-->")
    refl = (SRC / f"content/{lang}/{SLUG[n]}-after-game.md").read_text(encoding="utf-8")
    b = f"""<h1>{t}</h1><p class="lead">{lead}</p><p class="mut">{pick(m["time"], lang)}. {u["topic"]}: <a href="{SLUG[n]}.html">{META[n, lang][0]["title"]}</a></p>
<div class="game">{play}</div>
<p class="wm" aria-hidden="true">{COPY}</p>
<div class="prose">{blocks(refl, lang)}{after}</div>
<div class="pn"><a class="btn alt" href="{SLUG[n]}.html">{u["back"]}</a>""" + (f'<a class="btn" href="{SLUG[n+1]}.html">{u["next"]}: {META[n+1, lang][0]["title"]}</a>' if n + 1 in SLUG else "") + "</div>"
    (OUT / lang / f"{SLUG[n]}-game.js").write_text(pick((SRC / f"games/{SLUG[n]}.js").read_text(encoding="utf-8"), lang), encoding="utf-8")
    page(lang, f"{SLUG[n]}-game.html", t, lead, b, n, f'\n<script src="../assets/game.js"></script>\n<script src="{SLUG[n]}-game.js"></script>', '\n<link rel="stylesheet" href="../assets/game.css">')


def glossary(lang):
    u, i = UI[lang], (0, 1) if lang == "tr" else (1, 0)
    abc = "aâbcçdefgğhıiîjklmnoöpqrsştuüvwxyz"
    key = lambda s: [abc.find(c) if c in abc else -1 for c in s.replace("İ", "i").replace("I", "ı" if lang == "tr" else "i").lower()]
    rows = "".join(f'<div><dt>{t[i[0]]} <span lang="{"en" if lang == "tr" else "tr"}">{t[i[1]]}</span></dt><dd>{t[2 + i[0]]} <a href="{SLUG[t[5]]}.html">{META[t[5], lang][0]["menu"]}</a>{", " + (t[4] if lang == "tr" else en_ref(t[4])) if t[4] else ""}</dd></div>' for t in sorted(TERMS, key=lambda t: key(t[i[0]])))
    lead = {"tr": "Türkçe terim, İngilizcesi ve bir cümlelik açıklaması.", "en": "The English term, the Turkish one and a one-sentence explanation. You need the Turkish word to search the laws."}[lang]
    page(lang, "glossary.html", u["glossary"], lead, f'<h1>{u["glossary"]}</h1><p class="lead">{lead}</p><label for="find"><b>{u["search"]}</b></label><br><input class="find" id="find" type="search" autocomplete="off"> <span id="found" class="mut" aria-live="polite">{len(TERMS)} {u["terms"]}</span><dl class="gl">{rows}</dl>', "glossary")


def en_ref(r):
    r = r.replace("Anayasa", "Constitution").replace(" ve ", " and ")
    r = re.sub(r"\b(\d{4}) m\.", r"Law \1 Art. ", r)
    return re.sub(r"\bm\.", "Art. ", r)


def simple(lang, name):
    m, body = head(SRC / f"content/{lang}/{name}.md")
    key = ""
    if name == "teachers":   # yanıt anahtarı / answer key
        for n in QUIZ:
            for t, lab in (("pre", {"tr": "Ön test", "en": "Pre-test"}), ("post", {"tr": "Son test", "en": "Final test"})):
                key += f'<details class="qa"><summary>{META[n, lang][0]["menu"]}: {lab[lang]}</summary><ol>' + "".join(f'<li>{(q[5] if lang == "en" else q[4])[0]} <b>{(q[5] if lang == "en" else q[4])[1]}.</b> <span class="mut">{q[3] if lang == "en" else q[2]}{", " + {"tr": "kazanım", "en": "outcome"}[lang] + " " + q[1].split(".")[1] if q[1] else ""}</span></li>' for q in QUIZ[n] if q[0] == t) + "</ol></details>"
    b = blocks(body, lang, lambda k, a: key)
    page(lang, f"{name}.html", m["title"], m["lead"], f'<article class="prose"><h1>{m["title"]}</h1><p class="lead">{m["lead"]}</p>{b}</article>', name)


SKY = '<svg viewBox="0 0 560 300" aria-hidden="true" preserveAspectRatio="xMidYMax slice"><g fill="#9CC3E4"><path d="M0 130h50v130H0zM62 160h46v100H62zM120 110h54v150h-54zM330 120h50v140h-50zM392 90h58v170h-58zM462 140h44v120h-44zM516 104h44v156h-44z"/></g><g fill="#5F93C9"><path d="M30 170h56v90H30zM420 150h60v110h-60zM500 180h60v80h-60z"/></g><path d="M182 150L252 104l70 46z" fill="#B71C2E"/><path d="M190 150h124v110H190z" fill="#fff"/><path d="M204 164h14v82h-14zM230 164h14v82h-14zM262 164h14v82h-14zM288 164h14v82h-14z" fill="#C6D3E2"/><path d="M242 210h22v50h-22z" fill="#10233F"/><path d="M252 104V66l34 11-34 11" fill="#B71C2E" stroke="#10233F" stroke-width="4"/><path d="M0 260h560v40H0z" fill="#6D829D"/><path d="M0 280h560" stroke="#fff" stroke-width="4" stroke-dasharray="30 22"/><g transform="translate(36 236)"><rect width="104" height="38" rx="8" fill="#1446A0"/><path d="M10 8h22v14H10zM38 8h22v14H38zM66 8h22v14H66z" fill="#DDEBFA"/><circle cx="26" cy="40" r="9" fill="#10233F"/><circle cx="80" cy="40" r="9" fill="#10233F"/></g><g fill="#3D8B4A"><circle cx="346" cy="236" r="18"/><circle cx="376" cy="230" r="22"/></g><path d="M343 248h6v14h-6zM373 246h6v16h-6z" fill="#7A4B2A"/></svg>'
ART = {1: '<svg viewBox="0 0 240 84" aria-hidden="true"><path d="M20 30h50v54H20z" fill="#1446A0"/><path d="M14 30L45 10l31 20z" fill="#0D3176"/><path d="M95 30h50v54H95z" fill="#B71C2E"/><path d="M89 30l31-20 31 20z" fill="#8E1423"/><path d="M170 30h50v54h-50z" fill="#2C7FB8"/><path d="M164 30l31-20 31 20z" fill="#1D5F8C"/><path d="M37 54h16v30H37zM112 54h16v30h-16zM187 54h16v30h-16z" fill="#FFE9A8"/></svg>',
       2: '<svg viewBox="0 0 240 84" aria-hidden="true"><path d="M0 76h240v8H0z" fill="#6D829D"/><path d="M24 26h70v46H24z" fill="#1446A0"/><path d="M94 38h26l18 18v16H94z" fill="#1446A0"/><path d="M100 43h16l12 13h-28z" fill="#DDEBFA"/><circle cx="48" cy="73" r="10" fill="#10233F"/><circle cx="114" cy="73" r="10" fill="#10233F"/><circle cx="196" cy="34" r="24" fill="#B71C2E"/><path d="M193 20h6v18h-6zM193 42h6v6h-6z" fill="#fff"/></svg>',
       3: '<svg viewBox="0 0 240 84" aria-hidden="true"><path d="M30 44h22v40H30zM66 30h22v54H66zM102 14h22v70h-22z" fill="#1446A0"/><g fill="#F4C64E" stroke="#B08512" stroke-width="2"><ellipse cx="182" cy="74" rx="30" ry="9"/><ellipse cx="182" cy="61" rx="30" ry="9"/><ellipse cx="182" cy="48" rx="30" ry="9"/></g><path d="M182 36q-2-20 16-24 0 20-16 24z" fill="#3D8B4A"/></svg>',
       4: '<svg viewBox="0 0 240 84" aria-hidden="true"><circle cx="48" cy="28" r="16" fill="#F4C64E"/><path d="M20 84q30-34 62 0z" fill="#3D8B4A"/><path d="M96 12h52v72H96z" fill="#fff" stroke="#10233F" stroke-width="3"/><path d="M106 26h32v5h-32zM106 40h32v5h-32zM106 54h20v5h-20z" fill="#1446A0"/><path d="M128 64l7 7 13-15" fill="none" stroke="#1C6B45" stroke-width="5"/><path d="M170 34a13 13 0 0123-9 11 11 0 0118 9 9 9 0 01-3 17h-34a9 9 0 01-4-17z" fill="#5F93C9"/><path d="M178 58l-5 14M192 58l-5 14M206 58l-5 14" stroke="#1446A0" stroke-width="4"/></svg>'}


def index(lang):
    u = UI[lang]
    m, body = head(SRC / f"content/{lang}/home.md")
    cards = "".join(f'<div class="box ch"><div class="art">{ART[n]}</div><h3>{META[n, lang][0]["title"]}</h3><p>{META[n, lang][0]["lead"]}</p><div class="row"><a class="btn" href="{SLUG[n]}.html">{u["read"]}</a><a class="btn alt" href="{SLUG[n]}-slides.html">{u["slides"]}</a><a class="btn alt" href="{SLUG[n]}-game.html">{u["game"]}: {pick(GAMES[n, lang][0]["title"], lang)}</a></div></div>' for n in SLUG)
    b = blocks(body, lang, lambda k, a: f'<div class="cols topics">{cards}</div>')
    page(lang, "index.html", f'{u["brand"]}: {m["title"]}', m["lead"], f'<div class="hero"><div><h1>{m["title"]}</h1><p class="lead">{m["lead"]}</p>{picker(lang)}</div>{SKY}</div><div class="prose">{b}</div>')


def chooser():
    (OUT / "index.html").write_text(f"""<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kent ve İklim Atölyesi / City and Climate Workshop</title>
<meta name="description" content="Lise ve üniversite öğrencileri için belediyecilik ve iklim. Local government and climate for high school and university students.">
<meta name="author" content="{OWNER}">
<meta name="copyright" content="{COPY}">
<link rel="license" href="https://creativecommons.org/licenses/by/4.0/">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
{a11y('Erişilebilirlik <span lang="en">/ Accessibility</span>', "", " data-both")}<main><div class="wrap">
<div class="hero"><div><h1>Kent ve İklim Atölyesi <span lang="en" style="display:block;font-size:.5em;margin-top:8px">City and Climate Workshop</span></h1>
<p class="lead">Öğrenciler için belediyecilik ve iklim. <span lang="en">Local government and climate for students.</span></p>
<h2 style="font-size:1.1rem;margin:0 0 10px">Dilini seç <span lang="en">/ Choose your language</span></h2>
<div class="row"><a class="btn" href="tr/index.html" lang="tr" hreflang="tr">Türkçe</a><a class="btn" href="en/index.html" lang="en" hreflang="en">English</a></div></div>{SKY}</div>
<p class="mut">Kent ve İklim Atölyesi, eğitim amaçlı hazırlanmış bağımsız ve ücretsiz bir kaynaktır. Hiçbir kurumun resmi yayını değildir, hiçbir kurumla resmi bağı yoktur. <span lang="en">City and Climate Workshop is an independent and free resource made for education. It is not an official publication of any institution and has no official link to one.</span></p>
</div></main>
<footer><div class="wrap"><p class="cr"><strong>{COPY}.</strong> {UI["tr"]["lic"].format(o=OWNER)}</p><p class="cr" lang="en">{UI["en"]["lic"].format(o=OWNER)}</p><p><a href="tr/accessibility.html" hreflang="tr">Erişilebilirlik beyanı</a> · <a href="en/accessibility.html" lang="en" hreflang="en">Accessibility statement</a></p><p class="cr">{MARKLINE}</p></div></footer>
</body>
</html>
""", encoding="utf-8")


def main():
    check_quiz()
    # Yalnızca kendi ürettiğimiz klasörleri sil, CNAME gibi dosyalar kalsın.
    # Remove only the folders we generate, keep files such as CNAME.
    for d in (*LANGS, "assets"):
        shutil.rmtree(OUT / d, ignore_errors=True)
    for l in LANGS:
        (OUT / l).mkdir(parents=True)
    shutil.copytree(SRC / "static", OUT / "assets")
    (OUT / ".nojekyll").touch()
    # Arka plan filigranı, açık ve koyu tema / background watermark, light and dark theme
    for f, c, o in (("wm", "#10233F", ".055"), ("wm-dark", "#EAF1FA", ".06")):
        (OUT / f"assets/{f}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="420" height="260"><text x="210" y="140" text-anchor="middle" transform="rotate(-24 210 130)" font-family="sans-serif" font-weight="700" font-size="30" fill="{c}" fill-opacity="{o}">{COPY}</text></svg>\n', encoding="utf-8")
    for l in LANGS:
        index(l), glossary(l), simple(l, "teachers"), simple(l, "about"), simple(l, "accessibility")
        for n in SLUG:
            chapter(n, l), slides(n, l), game(n, l)
    chooser()
    print("docs/ hazır:", sum(1 for p in OUT.rglob("*.html")), "sayfa / pages")


if __name__ == "__main__":
    main()
