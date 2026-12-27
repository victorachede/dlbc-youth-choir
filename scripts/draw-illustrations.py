"""Draws the blog's illustrations: ink outlines that wobble, white shapes, a pastel shape peeking out behind each."""
import math, random
INK, PEACH, GREEN, TAN, BLUE = '#161613', '#F4B9A0', '#A9D5B5', '#EAD9AE', '#CFE0EC'

def smooth(pts, closed=True, jit=1.6):
    p = [(x + random.uniform(-jit, jit), y + random.uniform(-jit, jit)) for x, y in pts]
    if not closed:
        p = [p[0]] + p + [p[-1]]
    n = len(p)
    d = f'M{p[0 if closed else 1][0]:.1f} {p[0 if closed else 1][1]:.1f}'
    for i in range(n if closed else n - 3):
        a, b, c, e = (p[(i - 1) % n], p[i % n], p[(i + 1) % n], p[(i + 2) % n]) if closed else (p[i], p[i + 1], p[i + 2], p[i + 3])
        d += f' C{b[0]+(c[0]-a[0])/6:.1f} {b[1]+(c[1]-a[1])/6:.1f} {c[0]-(e[0]-b[0])/6:.1f} {c[1]-(e[1]-b[1])/6:.1f} {c[0]:.1f} {c[1]:.1f}'
    return d + ('Z' if closed else '')

def ellipse(cx, cy, rx, ry, rot=0, n=12):
    r = math.radians(rot)
    out = []
    for i in range(n):
        t = 2 * math.pi * i / n
        x, y = rx * math.cos(t), ry * math.sin(t)
        out.append((cx + x * math.cos(r) - y * math.sin(r), cy + x * math.sin(r) + y * math.cos(r)))
    return out

def box(x, y, w, h, r=14):
    return [(x+r, y), (x+w/2, y), (x+w-r, y), (x+w, y+r), (x+w, y+h/2), (x+w, y+h-r), (x+w-r, y+h), (x+w/2, y+h), (x+r, y+h), (x, y+h-r), (x, y+h/2), (x, y+r)]

def shape(pts, shadow=None, fill='#fff', dx=8, dy=7, jit=1.4):
    d = smooth(pts, jit=jit)
    s = f'<path d="{d}" fill="{shadow}" transform="translate({dx} {dy})"/>' if shadow else ''
    return s + f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="3.4" stroke-linejoin="round"/>'

def line(*pts, w=3.4):
    return f'<path d="{smooth(list(pts), closed=False, jit=0.9)}" fill="none" stroke="{INK}" stroke-width="{w}" stroke-linecap="round"/>'

def plus(x, y, s=8):
    return line((x-s, y), (x+s, y)) + line((x, y-s), (x, y+s))

def note(x, y, tint, s=1.0, pair=False):
    out = shape(ellipse(x, y, 13*s, 10*s, -20), tint, fill=INK, dx=4, dy=4, jit=.5) + line((x+12*s, y-3*s), (x+13*s, y-48*s))
    if pair:
        out += shape(ellipse(x+40*s, y-7*s, 13*s, 10*s, -20), tint, fill=INK, dx=4, dy=4, jit=.5) + line((x+52*s, y-10*s), (x+53*s, y-55*s)) + line((x+13*s, y-48*s), (x+53*s, y-55*s), w=7)
    else:
        out += line((x+13*s, y-48*s), (x+27*s, y-38*s), (x+28*s, y-24*s))
    return out

def mic():
    return (shape(ellipse(210, 105, 62, 66), PEACH) + line((162, 90), (210, 96), (258, 90)) + line((165, 126), (210, 132), (255, 126)) + line((192, 45), (189, 105), (193, 165)) + line((229, 45), (232, 105), (228, 165))
            + shape([(174, 164), (210, 172), (246, 164), (230, 262), (210, 268), (190, 262)], GREEN) + line((195, 200), (225, 200))
            + note(82, 160, TAN, pair=True) + note(312, 112, BLUE) + note(316, 236, GREEN, .8) + plus(95, 70) + plus(335, 175, 7) + line((120, 298), (210, 297), (302, 298)))

def book():
    left = [(62, 92), (130, 76), (208, 96), (208, 180), (208, 262), (130, 244), (62, 258), (64, 176)]
    right = [(212, 96), (290, 76), (358, 92), (356, 176), (358, 258), (290, 244), (212, 262), (212, 180)]
    out = shape(left, TAN, jit=.8) + shape(right, PEACH, jit=.8)
    for y in (120, 138, 156): out += line((86, y), (136, y-9), (188, y+2), w=2.6)
    for y in (196, 214): out += line((86, y), (136, y-9), (188, y+2), w=2.6)
    for y in (122, 140, 158, 196, 214): out += line((232, y+2), (284, y-9), (334, y), w=2.6)
    return out + note(118, 60, GREEN, .8) + note(236, 58, BLUE, .8, pair=True) + plus(40, 150) + plus(384, 170, 7)

def singers():
    out = ''
    for x, y, tint, big in ((105, 150, GREEN, .9), (315, 150, TAN, .9), (210, 128, PEACH, 1.08)):
        out += shape([(x-52*big, y+128), (x-46*big, y+68), (x-22*big, y+46), (x+22*big, y+46), (x+46*big, y+68), (x+52*big, y+128), (x, y+131)], tint)
        out += shape(ellipse(x, y, 34*big, 37*big), tint, dx=6, dy=5)
        out += line((x-18, y-8), (x-12, y-13), (x-6, y-8)) + line((x+6, y-8), (x+12, y-13), (x+18, y-8))
        out += shape(ellipse(x, y+13, 9*big, 11*big), None, fill=INK, jit=.4)
    return out + note(52, 82, BLUE, .8) + note(276, 62, GREEN, .8, pair=True) + plus(146, 52) + plus(384, 104, 7) + line((40, 284), (210, 283), (384, 284))

def keys():
    out = shape(box(52, 128, 316, 128), BLUE, jit=.8)
    for i in range(1, 9): out += line((52+i*35, 130), (52+i*35, 254), w=2.6)
    for i in (1, 2, 4, 5, 6, 8):
        out += shape(box(52+i*35-11, 128, 22, 74, 5), None, fill=INK, jit=.3)
    return out + note(104, 88, PEACH, pair=True) + note(262, 74, GREEN) + note(322, 96, TAN, .7) + plus(196, 52) + plus(380, 290, 7) + line((60, 286), (210, 285), (360, 286))

for name, draw in {'mic': mic, 'book': book, 'singers': singers, 'keys': keys}.items():
    random.seed(name)
    open(f'public/illustrations/{name}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340" width="420" height="340">{draw()}</svg>\n')
