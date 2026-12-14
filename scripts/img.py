import sys,glob,os
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
for f in sorted(glob.glob(src+'/*.jpg')):
    n=os.path.splitext(os.path.basename(f))[0].lower()
    im=Image.open(f).convert('RGB')
    for w in (480,960):
        c=im.copy(); 
        if c.width>w: c=c.resize((w,round(c.height*w/c.width)),Image.LANCZOS)
        c.save(f'{dst}/{n}-{w}.webp','WEBP',quality=78)
    print(n,im.size)
for f in glob.glob('/tmp/prev_*.png'):
    n=os.path.basename(f)[5:-4]; im=Image.open(f).convert('RGB')
    if im.width>900: im=im.resize((900,round(im.height*900/im.width)),Image.LANCZOS)
    im.save(f'public/img/osvedceni/{n}.webp','WEBP',quality=80); print(n,im.size)
im=Image.open('public/img/brand/logo.png'); print('logo',im.size,im.mode)
