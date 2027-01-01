"""Dall'immagine intera e dalle maschere di park.py ricava img/park-*.webp: python taglia.py <uscita di park.py> <cartella img>"""
import sys, os
from PIL import Image, ImageEnhance, ImageFilter
U, I = sys.argv[1:3]; t = Image.open(f'{U}/tutto.png').convert('RGB').resize((1080, 1000), Image.LANCZOS); t = ImageEnhance.Color(ImageEnhance.Brightness(t).enhance(1.07)).enhance(1.10)
t.save(f'{I}/park-tutto.webp', quality=74, method=6)
for k in 'VRBMF':
    a = Image.open(f'{U}/m-{k}.png').getchannel('A').resize((1080, 1000)); c = t.convert('RGBA'); c.putalpha(a); c.save(f'{I}/park-{k}.webp', quality=74, method=6, alpha_quality=80)
for k in ('tutto', *'VRBMF'): print(k, os.path.getsize(f'{I}/park-{k}.webp') // 1024, 'KB')
