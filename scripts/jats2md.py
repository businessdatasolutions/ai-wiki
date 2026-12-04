"""Convert a JATS article (PMC / Europe PMC fullTextXML) to markdown (stdlib only).

Usage: python3 -I jats2md.py in.xml out.md
Fetch: https://www.ebi.ac.uk/europepmc/webservices/rest/<PMCID>/fullTextXML

Tables become markdown tables (rowspan/colspan filled), MathML becomes TeX-like
text, figures keep only their caption and image filename. Front matter (title,
authors, affiliations, significance + abstract), body, footnotes, references.
"""
import sys, re
import xml.etree.ElementTree as ET

MML = '{http://www.w3.org/1998/Math/MathML}'
XL = '{http://www.w3.org/1999/xlink}'

def ln(e):  # local name
    t = e.tag
    return t.split('}')[1] if isinstance(t, str) and '}' in t else t

def math(e):
    n = ln(e); ch = [c for c in e]
    if n in ('mi', 'mn', 'mo', 'mtext'):
        t = (e.text or '').strip()
        return t if n != 'mtext' else (' %s ' % t if t else ' ')
    if n == 'mspace': return ' '
    if n == 'msub': return '%s_{%s}' % (math(ch[0]), math(ch[1]))
    if n == 'msup': return '%s^{%s}' % (math(ch[0]), math(ch[1]))
    if n == 'msubsup': return '%s_{%s}^{%s}' % (math(ch[0]), math(ch[1]), math(ch[2]))
    if n == 'mfrac': return '\\frac{%s}{%s}' % (math(ch[0]), math(ch[1]))
    if n == 'msqrt': return '\\sqrt{%s}' % ''.join(math(c) for c in ch)
    if n == 'mover': return '%s^{%s}' % (math(ch[0]), math(ch[1]))
    if n == 'munder': return '%s_{%s}' % (math(ch[0]), math(ch[1]))
    if n == 'mtable': return ' \\\\ '.join(math(c) for c in ch)
    if n == 'mtr': return ' '.join(math(c) for c in ch)
    return ''.join(math(c) for c in ch)

def tidy_math(s):
    return re.sub(r'\s+', ' ', s).strip()

def inline(e):
    """Render inline content of an element (text + children + tails)."""
    out = [e.text or '']
    for c in e:
        n = ln(c)
        if n == 'italic': out.append('*%s*' % inline(c).strip() if inline(c).strip() else '')
        elif n == 'bold': out.append('**%s**' % inline(c).strip() if inline(c).strip() else '')
        elif n == 'sup': out.append(inline(c) if re.fullmatch(r'[∗*†‡§¶#‖]+', inline(c).strip()) else '^%s^' % inline(c))
        elif n == 'label' and ln(e) == 'aff': out.append('(%s) ' % inline(c).strip())
        elif n == 'sub': out.append('~%s~' % inline(c))
        elif n == 'inline-formula':
            m = c.find('.//' + MML + 'math')
            out.append('$%s$' % tidy_math(math(m)) if m is not None else inline(c))
        elif n == 'xref': out.append(inline(c))
        elif n == 'ext-link':
            t = inline(c).strip(); h = c.get(XL + 'href') or ''
            out.append(t if t and t != h else h)
        elif n in ('fn', 'table-wrap', 'fig', 'disp-formula'): pass
        else: out.append(inline(c))
        out.append(c.tail or '')
    return ''.join(out)

def clean(s):
    return re.sub(r'[ \t\r\n]+', ' ', s).strip()

def table(tw):
    rows = []
    for sect in ('thead', 'tbody'):
        for s in tw.iter():
            if ln(s) == sect:
                for tr in s:
                    if ln(tr) == 'tr': rows.append(tr)
    grid = {}; maxc = 0
    for r, tr in enumerate(rows):
        c = 0
        for cell in tr:
            while (r, c) in grid: c += 1
            rs = int(cell.get('rowspan', 1)); cs = int(cell.get('colspan', 1))
            txt = clean(inline(cell)).replace('|', '\\|')
            for dr in range(rs):
                for dc in range(cs):
                    grid[(r + dr, c + dc)] = txt if dc == 0 else ''
            c += cs; maxc = max(maxc, c)
    lines = []
    nrows = len(rows)
    body = [[grid.get((r, c), '') for c in range(maxc)] for r in range(nrows)]
    body = [row for row in body if any(x for x in row)]  # drop spacer rows
    if not body: return ''
    lines.append('| ' + ' | '.join(body[0]) + ' |')
    lines.append('|' + '---|' * maxc)
    for row in body[1:]: lines.append('| ' + ' | '.join(row) + ' |')
    return '\n'.join(lines)

def block(e, level, out):
    n = ln(e)
    if n == 'sec':
        t = e.find('title')
        if t is not None: out.append('#' * min(level, 6) + ' ' + clean(inline(t)) + '\n')
        for c in e:
            if ln(c) != 'title': block(c, level + 1, out)
    elif n == 'p':
        txt = clean(inline(e))
        if txt: out.append(txt + '\n')
        for c in e.iter():
            if c is not e and ln(c) in ('table-wrap', 'fig', 'disp-formula'): block(c, level, out)
    elif n == 'list':
        for li in e:
            if ln(li) == 'list-item':
                lab = li.find('label')
                out.append('- ' + (clean(inline(lab)) + ' ' if lab is not None else '') + ' '.join(clean(inline(p)) for p in li if ln(p) == 'p') + '\n')
    elif n == 'table-wrap':
        lab = e.find('label'); cap = e.find('caption')
        out.append('**%s** %s\n' % (clean(inline(lab)) if lab is not None else '', clean(' '.join(inline(p) for p in cap)) if cap is not None else ''))
        out.append(table(e) + '\n')
        foot = e.find('table-wrap-foot')
        if foot is not None: out.append('*Table note:* ' + clean(' '.join(inline(x) for x in foot.iter() if ln(x) in ('p',))) + '\n')
    elif n == 'fig':
        lab = e.find('label'); cap = e.find('caption')
        g = next((x for x in e.iter() if ln(x) == 'graphic' and x.get('content-type') != 'thumb'), None)
        href = g.get(XL + 'href') if g is not None else ''
        out.append('**%s** %s *(Figure image not included in this markdown: `%s`.)*\n' % (clean(inline(lab)) if lab is not None else '', clean(' '.join(inline(p) for p in cap)) if cap is not None else '', href))
    elif n == 'disp-formula':
        m = e.find('.//' + MML + 'math'); lab = e.find('label')
        out.append('$$%s$$ %s\n' % (tidy_math(math(m)) if m is not None else '', clean(inline(lab)) if lab is not None else ''))
    elif n == 'ref-list':
        for r in e.iter('ref'):
            lab = r.findtext('label') or ''
            mc = r.find('mixed-citation')
            cs = next((x for x in r.iter() if ln(x) == 'named-content' and x.get('content-type') == 'citation-string'), None)
            src = cs if cs is not None else mc
            doi = next((x.get(XL + 'href') for x in r.iter() if ln(x) == 'ext-link' and x.get('ext-link-type') == 'doi'), None)
            txt = clean(inline(src)) if src is not None else ''
            if cs is None and mc is not None:
                txt = clean(''.join([mc.text or ''] + [inline(x) + (x.tail or '') for x in mc if ln(x) not in ('pub-id', 'comment')]))
            out.append('%s. %s%s\n' % (lab.strip().rstrip('.'), txt, (' doi:' + doi) if doi and doi not in txt else ''))
    elif n in ('title',): pass
    else:
        for c in e: block(c, level, out)

def main(src, dst):
    xml = open(src, encoding='utf-8').read()
    xml = re.sub(r'<\?[^>]*\?>', '', xml)
    xml = re.sub(r'<!DOCTYPE[^>]*>', '', xml)
    root = ET.fromstring(xml)
    out = []
    meta = root.find('.//article-meta')
    out.append('# ' + clean(inline(meta.find('.//article-title'))) + '\n')
    auths = []
    for c in meta.iter('contrib'):
        nm = c.find('name')
        if nm is not None: auths.append('%s %s' % (clean(nm.findtext('given-names') or ''), clean(nm.findtext('surname') or '')))
    out.append('**Authors:** ' + ', '.join(auths) + '\n')
    for a in meta.iter('aff'):
        out.append('- ' + clean(inline(a)) + '\n')
    for ab in meta.iter('abstract'):
        t = ab.find('title')
        out.append('## ' + (clean(inline(t)) if t is not None else 'Abstract') + '\n')
        for p in ab:
            if ln(p) == 'p': out.append(clean(inline(p)) + '\n')
    body = root.find('.//body')
    for c in body: block(c, 2, out)
    back = root.find('.//back')
    if back is not None:
        for c in back:
            if ln(c) == 'ref-list':
                out.append('## References\n')
                for r in c.iter('ref'):
                    lab = r.findtext('label') or ''
                    mc = r.find('mixed-citation')
                    out.append('%s. %s\n' % (lab.strip(), clean(inline(mc)) if mc is not None else ''))
            elif ln(c) in ('fn-group',):
                out.append('## Footnotes\n')
                for fn in c.iter('fn'):
                    lab = fn.findtext('label') or ''
                    out.append('- %s %s\n' % (lab.strip(), ' '.join(clean(inline(p)) for p in fn if ln(p) == 'p')))
            elif ln(c) in ('ack', 'sec', 'notes'):
                block(c, 2, out)
    # body-level footnotes (PNAS puts them in <fn-group> inside back or inline)
    open(dst, 'w', encoding='utf-8').write('\n'.join(out))

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
