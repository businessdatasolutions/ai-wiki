"""Convert an arXiv LaTeXML HTML page to markdown (bs4 + lxml only).

Usage: python3 -I latexml2md.py in.html out.md
Handles headings, paragraphs, inline math (TeX alttext), citations, emphasis,
figures and table captions, ltx_tabular tables (to pipe tables, spans flattened),
code listings, itemize/enumerate, footnotes (inlined in brackets), bibliography.
"""
import re
import sys

from bs4 import BeautifulSoup, NavigableString, Tag


def cls(t):
    return t.get("class") or [] if isinstance(t, Tag) else []


def tex_of(math):
    ann = math.find("annotation", attrs={"encoding": "application/x-tex"})
    tex = ann.get_text() if ann else math.get("alttext", "")
    tex = " ".join(tex.split())
    return f"${tex}$" if tex else ""


def inline(node):
    """Render node's content as one line of inline markdown."""
    if isinstance(node, NavigableString):
        return str(node)
    if not isinstance(node, Tag):
        return ""
    c = cls(node)
    n = node.name
    if n in ("script", "style", "button"):
        return ""
    if n == "math":
        return tex_of(node)
    if "ltx_note" in c:  # footnote: inline it
        content = node.find(class_="ltx_note_content")
        if not content:
            return ""
        txt = inline_children(content)
        txt = re.sub(r"^\s*\d+\s*", "", txt).strip()
        return f" [Footnote: {txt}]"
    if "ltx_ERROR" in c:  # unknown LaTeX macro: drop raw macro names
        t = node.get_text()
        return "" if t.strip().startswith("\\") else inline_children(node)
    if n == "br":
        return " "
    if n in ("em", "i") or "ltx_font_italic" in c or "ltx_emph" in c:
        t = inline_children(node).strip()
        return f"*{t}*" if t else ""
    if n in ("b", "strong") or "ltx_font_bold" in c:
        t = inline_children(node).strip()
        return f"**{t}**" if t else ""
    if n == "code" or "ltx_font_typewriter" in c:
        t = inline_children(node).strip()
        return f"`{t}`" if t else ""
    if n == "sup":
        return "^" + inline_children(node)
    if n == "sub":
        return "_" + inline_children(node)
    if n == "svg":
        texts = [" ".join(inline_children(fo).split()) for fo in node.find_all("foreignobject")]
        texts = [t for t in texts if t]
        if not texts:
            return ""
        joined = " ".join(texts)
        return f" (`{joined}`)" if len(joined) < 80 else " [diagram text: " + " | ".join(texts) + "]"
    if n == "img":
        alt = node.get("alt", "")
        return f" [image: {alt}]" if alt else " [image]"
    return inline_children(node)


def inline_children(node):
    return "".join(inline(ch) for ch in node.children)


def clean(s):
    s = re.sub(r"[ \t ]+", " ", s)
    s = re.sub(r" ([,.;:)])", r"\1", s)
    s = re.sub(r"\( ", "(", s)
    return s.strip()


def table_md(tab):
    rows = []
    pending = {}  # column index -> remaining rows covered by a rowspan cell above
    for tr in tab.find_all(lambda t: t.name in ("tr",) or (t.name == "span" and "ltx_tr" in cls(t))):
        nearest = tr.find_parent(lambda t: t.name == "table" or "ltx_tabular" in cls(t))
        if nearest is not tab:  # row of a nested tabular
            continue
        cells = []
        col = 0
        tds = tr.find_all(lambda t: t.name in ("td", "th") or (t.name == "span" and "ltx_td" in cls(t)), recursive=False)
        for td in tds:
            while pending.get(col, 0) > 0:  # skip columns covered from above
                pending[col] -= 1
                cells.append("")
                col += 1
            txt = " ".join(clean(inline_children(td)).split()).replace("|", "\\|")
            cspan = int(td.get("colspan", 1) or 1)
            rspan = int(td.get("rowspan", 1) or 1)
            for k in range(cspan):
                cells.append(txt if k == 0 else "")
                if rspan > 1:
                    pending[col] = rspan - 1
                col += 1
        while pending.get(col, 0) > 0:
            pending[col] -= 1
            cells.append("")
            col += 1
        if any(cells):
            rows.append(cells)
    if not rows:
        return ""
    w = max(len(r) for r in rows)
    rows = [r + [""] * (w - len(r)) for r in rows]
    out = ["| " + " | ".join(rows[0]) + " |", "|" + "---|" * w]
    out += ["| " + " | ".join(r) + " |" for r in rows[1:]]
    return "\n".join(out)


def caption(fig):
    cap = fig.find("figcaption", recursive=True)
    return clean(inline_children(cap)) if cap else ""


def block(node, out):
    """Append markdown blocks for node to out."""
    if isinstance(node, NavigableString):
        t = clean(str(node))
        if t:
            out.append(t)
        return
    if not isinstance(node, Tag):
        return
    c = cls(node)
    n = node.name
    if n in ("script", "style", "nav", "button", "footer"):
        return
    if re.fullmatch(r"h[1-6]", n):
        level = int(n[1])
        if "ltx_title_abstract" in c or clean(node.get_text(" ")) == "Abstract":
            level = 2
        for junk in node.find_all(["svg", "img"]):
            junk.decompose()
        out.append("#" * level + " " + " ".join(clean(inline_children(node)).split()))
        return
    if n == "figure":
        is_table = "ltx_table" in c
        cap = caption(fig=node)
        tabs = node.find_all(lambda t: t.name == "table" and "ltx_tabular" in cls(t))
        tabs = tabs or node.find_all(lambda t: t.name == "span" and "ltx_tabular" in cls(t) and not t.find_parent(lambda p: p.name == "span" and "ltx_tabular" in cls(p)))
        if cap:
            cap = " ".join(cap.replace("**", "").split())
            out.append(f"**{cap}**")
        for tab in tabs:
            md = table_md(tab)
            if md:
                out.append(md)
        if not is_table:
            texts = []
            for svg in node.find_all("svg"):
                for fo in svg.find_all("foreignobject"):
                    t = " ".join(fo.get_text(" ").split())
                    if t:
                        texts.append(t)
            for listing in node.find_all(class_="ltx_listing"):
                block(listing, out)
            if texts:
                out.append("> Diagram text: " + " | ".join(texts))
            elif not tabs:
                out.append("*[figure image not reproduced]*")
        return
    if "ltx_listing" in c:
        lines = [l.get_text().replace(" ", " ").rstrip() for l in node.find_all(class_="ltx_listingline")]
        out.append("```\n" + "\n".join(lines) + "\n```")
        return
    if n == "table" and "ltx_tabular" in c:
        md = table_md(node)
        if md:
            out.append(md)
        return
    if "ltx_equation" in c or "ltx_equationgroup" in c:
        maths = node.find_all("math")
        tag = node.find(class_="ltx_tag_equation")
        eq = " ".join(tex_of(m) for m in maths)
        out.append(f"$${eq.strip('$')}$$" + (f"  {clean(tag.get_text())}" if tag else ""))
        return
    if n in ("ul", "ol"):
        for i, li in enumerate(node.find_all("li", recursive=False), 1):
            if "ltx_bibitem" in cls(li):
                out.append("- " + " ".join(clean(inline_children(li)).split()))
                continue
            sub = []
            tag = li.find(class_="ltx_tag", recursive=False)
            for ch in li.children:
                if ch is tag:
                    continue
                block(ch, sub)
            text = " ".join(sub)
            out.append(("- " if n == "ul" else f"{i}. ") + text)
        return
    if n == "p" or "ltx_p" in c:
        t = " ".join(clean(inline_children(node)).split())
        if t:
            out.append(t)
        return
    if "ltx_authors" in c:
        out.append(clean(inline_children(node)))
        return
    # containers: recurse
    has_block_child = any(isinstance(ch, Tag) for ch in node.children)
    if not has_block_child:
        t = clean(inline_children(node))
        if t:
            out.append(t)
        return
    for ch in node.children:
        block(ch, out)


def main(src, dst):
    soup = BeautifulSoup(open(src, encoding="utf-8").read(), "lxml")
    art = soup.find("article")
    out = []
    block(art, out)
    md = "\n\n".join(x for x in out if x.strip())
    # Final cleanup: macro residue before the title, LaTeX-only lines,
    # whitespace-only lines, code spans doubled by typewriter text in diagrams.
    first = re.search(r"^# ", md, re.M)
    if first:
        md = md[first.start():]
    md = re.sub(r"^\s*(\\nobibliography|\*)\s*$", "", md, flags=re.M)
    md = re.sub(r"^[^\S\n]+$", "", md, flags=re.M)  # incl. non-breaking spaces
    md = re.sub(r"(?<!`)``(?!`)", "`", md)  # keep ``` fences intact
    md = re.sub(r"\n{3,}", "\n\n", md)
    open(dst, "w", encoding="utf-8").write(md + "\n")
    print(f"wrote {dst}: {len(md.splitlines())} lines, {len(md.split())} words")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
