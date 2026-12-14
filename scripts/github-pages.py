# Připraví build pro GitHub Pages (web běží v podsložce, např. /skoleniarevize/).
# 1) relativní cesty ve všech stránkách, 2) stránka 404 s absolutními cestami s předponou.
import os, re, subprocess, sys
base = sys.argv[1].strip('/')  # např. "skoleniarevize"
here = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, '-I', os.path.join(here, 'relativize.py'), 'dist', 'site'], check=True)
s = open('dist/404.html', encoding='utf-8').read()
s = re.sub(r'(href|src|action)="/(?!/)', rf'\1="/{base}/', s)
open('site/404.html', 'w', encoding='utf-8').write(s)
open('site/.nojekyll', 'w').close()
for x in ['_headers', '_redirects']:
    p = os.path.join('site', x)
    if os.path.exists(p): os.remove(p)
print('GitHub Pages build hotový ve složce site/')
