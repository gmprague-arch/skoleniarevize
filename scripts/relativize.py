# Převede build Astro na verzi otevíratelnou z disku (file://): relativní cesty + index.html u odkazů.
import os, re, sys, shutil
src, dst = sys.argv[1], sys.argv[2]
if os.path.exists(dst): shutil.rmtree(dst)
shutil.copytree(src, dst)
ASSET = re.compile(r'^/(_astro|img|pdf|favicon)')
def fix(path, rel):
    if path.startswith('//') or not path.startswith('/'): return path
    m = re.match(r'^([^?#]*)([?#].*)?$', path); p, tail = m.group(1), m.group(2) or ''
    if ASSET.match(p) or re.search(r'\.[a-z0-9]{2,5}$', p): return rel + p.lstrip('/') + tail
    p = p.strip('/')
    return rel + (p + '/' if p else '') + 'index.html' + tail
for root, _, files in os.walk(dst):
    for f in files:
        fp = os.path.join(root, f)
        depth = os.path.relpath(fp, dst).count(os.sep)
        rel = '../' * depth or './'
        if f.endswith('.html'):
            s = open(fp, encoding='utf-8').read()
            # file:// neumí externí moduly → vložit obsah skriptu přímo do stránky
            def inl(m):
                js = open(os.path.join(src, m.group(1).lstrip('/')), encoding='utf-8').read()
                return '<script type="module">' + js.replace('</script', '<\\/script') + '</script>'
            s = re.sub(r'<script type="module" src="(/_astro/[^"]+\.js)"></script>', inl, s)
            s = re.sub(r'(href|src|action)="(/[^"]*)"', lambda m: f'{m.group(1)}="{fix(m.group(2), rel)}"', s)
            s = re.sub(r'srcset="([^"]*)"', lambda m: 'srcset="' + ', '.join(' '.join([fix(x.split()[0], rel)] + x.split()[1:]) for x in m.group(1).split(',')) + '"', s)
            s = re.sub(r'url\((/[^)]*)\)', lambda m: f'url({fix(m.group(1), rel)})', s)
            s = re.sub(r'&quot;(/(?:img|pdf)/[^&]*)&quot;', lambda m: f'&quot;{fix(m.group(1), rel)}&quot;', s)
            open(fp, 'w', encoding='utf-8').write(s)
        elif f.endswith('.css'):
            s = open(fp, encoding='utf-8').read()
            s = re.sub(r'url\(/_astro/', 'url(./', s)
            open(fp, 'w', encoding='utf-8').write(s)
for x in ['_headers', '_redirects']:
    try: os.remove(os.path.join(dst, x))
    except FileNotFoundError: pass
