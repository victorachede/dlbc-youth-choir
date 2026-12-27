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

def ground(y=292): return line((56, y), (210, y-1), (364, y))
def dot(x, y, r=6): return shape(ellipse(x, y, r, r), None, fill=INK, jit=.3)
def heart_pts(cx, cy, s):
    return [(cx, cy-34*s), (cx+30*s, cy-62*s), (cx+66*s, cy-44*s), (cx+66*s, cy-4*s), (cx+36*s, cy+34*s), (cx, cy+64*s), (cx-36*s, cy+34*s), (cx-66*s, cy-4*s), (cx-66*s, cy-44*s), (cx-30*s, cy-62*s)]

def drum():
    return (shape([(110,130),(210,118),(310,130),(304,240),(210,262),(116,240)], PEACH) + shape(ellipse(210,130,100,30), TAN) + line((112,150),(150,238),(188,160),(226,248),(268,160),(300,230),w=2.8)
            + line((150,62),(214,120),w=5) + dot(147,59,9) + line((300,60),(232,118),w=5) + dot(303,57,9) + note(66,110,GREEN,.8) + note(354,210,BLUE,.8) + plus(212,50) + ground())

def guitar():
    return (shape([(190,150),(222,146),(246,166),(238,196),(266,222),(260,266),(212,288),(160,270),(150,232),(176,202),(166,172)], TAN) + shape(ellipse(207,214,20,20), None, fill=INK, jit=.5)
            + shape([(198,54),(216,54),(218,150),(196,150)], BLUE, jit=.6) + shape(box(188,24,38,34,8), PEACH) + line((183,32),(188,34)) + line((226,34),(232,32)) + line((204,58),(202,246),w=2) + line((211,58),(212,246),w=2)
            + line((184,248),(232,246),w=6) + note(94,140,GREEN,pair=True) + note(322,130,PEACH) + plus(316,218) + plus(104,240,7))

def headphones():
    return (line((112,200),(112,120),(150,70),(210,54),(270,70),(308,120),(308,200),w=13) + shape(box(86,170,58,100,26), PEACH) + shape(box(276,170,58,100,26), GREEN)
            + note(186,206,TAN,pair=True) + plus(60,96) + plus(360,110,7) + ground())

def bible():
    return (shape([(104,64),(206,56),(316,62),(318,160),(314,262),(206,268),(108,262),(102,160)], TAN, jit=.8) + line((134,62),(132,162),(136,264),w=3)
            + line((226,110),(226,210),w=9) + line((194,140),(258,140),w=9) + line((276,262),(276,298),(290,286),(304,298),(302,262),w=3) + plus(66,92) + plus(358,110) + plus(350,226,7))

def praying():
    left=[(206,62),(188,96),(168,150),(150,190),(142,232),(168,262),(206,248),(209,160)]
    right=[(214,62),(232,96),(252,150),(270,190),(278,232),(252,262),(214,248),(211,160)]
    return (shape([(120,296),(140,236),(170,260),(160,300)], BLUE) + shape([(300,296),(280,236),(250,260),(260,300)], BLUE) + shape(left, PEACH, jit=.8) + shape(right, PEACH, jit=.8)
            + line((190,120),(196,188),w=2.6) + line((230,120),(224,188),w=2.6) + line((120,70),(146,92)) + line((300,70),(274,92)) + line((100,140),(130,146)) + line((320,140),(290,146)) + line((210,24),(210,44)))

def candle():
    return (shape(box(172,148,76,130,12), TAN) + line((210,148),(210,126)) + shape([(210,50),(232,86),(228,112),(210,124),(192,112),(188,86)], PEACH) + shape(ellipse(210,104,8,12), None, fill=TAN, jit=.4)
            + shape(ellipse(210,280,86,16), GREEN) + line((188,170),(190,200),w=2.6) + line((150,60),(166,78)) + line((270,60),(254,78)) + line((138,104),(160,106)) + line((282,104),(260,106)) + plus(92,200) + plus(330,190,7))

def heart():
    return (shape(heart_pts(210,164,1.55), PEACH) + line((150,130),(160,108),(178,102),w=4) + note(64,132,GREEN,.8) + note(344,110,BLUE,.8,pair=False) + plus(90,66) + plus(340,238) + plus(84,236,7))

def dove():
    return (shape([(92,190),(140,168),(178,164),(196,108),(236,66),(248,112),(236,166),(272,150),(300,122),(330,130),(312,146),(318,162),(292,196),(248,222),(186,226),(140,214),(100,232),(108,204)], BLUE)
            + dot(303,138,4) + line((198,168),(216,120),(232,96),w=2.8) + line((322,146),(354,156),(372,190),w=3) + shape(ellipse(364,170,14,7,40), GREEN) + shape(ellipse(382,196,13,7,-20), GREEN) + plus(80,90) + plus(120,276,7) + plus(300,260))

def church():
    return (shape([(112,160),(210,100),(308,160),(308,282),(210,284),(112,282)], TAN, jit=.8) + shape([(184,116),(184,66),(210,42),(236,66),(236,116),(210,100)], PEACH, jit=.6)
            + line((210,10),(210,42),w=5) + line((197,22),(223,22),w=5) + shape([(184,282),(184,226),(196,208),(210,202),(224,208),(236,226),(236,282)], GREEN, jit=.6)
            + shape(ellipse(210,158,19,19), BLUE) + shape(box(134,190,30,46,12), BLUE) + shape(box(256,190,30,46,12), BLUE) + ground(286) + plus(72,110) + plus(352,96))

def sunrise():
    out = shape([(128,232),(134,190),(166,158),(210,146),(254,158),(286,190),(292,232),(210,234)], TAN)
    for a,b in (((210,120),(210,70)),((150,138),(120,100)),((270,138),(300,100)),((106,188),(62,168)),((314,188),(358,168))): out += line(a,b,w=5)
    return out + shape([(40,232),(100,214),(170,240),(250,224),(320,242),(382,228),(384,282),(210,290),(40,282)], GREEN) + line((180,190),(190,183),(200,190)) + line((220,190),(230,183),(240,190)) + line((192,208),(210,218),(228,208))

def bus():
    out = shape(box(56,110,308,136,28), PEACH)
    for x in (80,140,200,260): out += shape(box(x,132,46,48,9), BLUE)
    out += shape(box(318,132,32,90,8), GREEN) + line((58,210),(312,210))
    for x in (122,292): out += shape(ellipse(x,248,27,27), None, fill=INK, jit=.5) + shape(ellipse(x,248,9,9), None, jit=.3)
    return out + ground(278) + line((20,150),(42,150)) + line((14,180),(40,180)) + note(120,80,TAN,.7) + note(250,76,GREEN,.7,pair=True)

def calendar():
    out = shape(box(96,82,228,200,22), BLUE) + line((98,134),(210,132),(322,134))
    for x in (150,270): out += line((x,60),(x,104),w=9)
    for y in (166,204,242):
        for x in (134,184,234,284): out += dot(x,y,5)
    return out + shape(ellipse(234,204,22,22), None, fill=PEACH, jit=.5) + dot(234,204,5) + plus(62,70) + plus(362,120) + plus(356,252,7)

def trumpet():
    return (shape([(86,170),(230,168),(286,160),(350,112),(354,178),(352,244),(288,200),(230,190),(86,190)], TAN, jit=.8) + shape(box(60,166,30,28,8), PEACH)
            + line((124,190),(126,230),(158,244),(236,242),(262,224),(264,192),w=6) + ''.join(line((x,168),(x,126),w=6) + shape(ellipse(x,120,13,7), GREEN) for x in (148,182,216))
            + note(96,104,BLUE,.8) + note(296,76,PEACH,.8,pair=True) + plus(378,70,7) + ground(286))

def violin():
    return (shape([(210,96),(246,108),(252,142),(232,164),(234,182),(266,206),(264,252),(236,278),(210,284),(184,278),(156,252),(154,206),(186,182),(188,164),(168,142),(174,108)], PEACH)
            + shape([(202,30),(218,30),(216,196),(204,196)], TAN, jit=.5) + shape(ellipse(210,24,13,13), GREEN) + line((180,208),(186,232),(178,250),w=3) + line((240,208),(234,232),(242,250),w=3) + line((196,236),(224,234),w=7)
            + line((86,232),(196,170),(338,78),w=5) + note(100,108,BLUE,.8) + note(326,208,GREEN,.8) + plus(330,150,7))

def speaker():
    out = shape(box(128,48,164,240,20), GREEN) + shape(ellipse(210,110,30,30), TAN) + shape(ellipse(210,214,56,56), BLUE) + shape(ellipse(210,214,22,22), None, fill=INK, jit=.4) + dot(210,110,8)
    for s,x in ((1,310),(-1,110)):
        out += line((x,140),(x+s*16,168),(x,196),w=4) + line((x+s*22,120),(x+s*46,168),(x+s*22,216),w=4)
    return out + ground(292)

def spotlight():
    return (shape([(62,40),(120,28),(138,70),(84,92)], TAN) + shape([(358,40),(300,28),(282,70),(336,92)], PEACH) + line((110,92),(150,250),w=2.6) + line((136,74),(252,244),w=2.6) + line((310,92),(270,250),w=2.6) + line((284,74),(168,244),w=2.6)
            + shape(ellipse(210,260,120,26), BLUE) + shape(ellipse(210,188,28,30), GREEN) + shape([(172,258),(178,228),(210,218),(242,228),(248,258),(210,262)], GREEN) + dot(200,184,3) + dot(220,184,3) + shape(ellipse(210,200,6,8), None, fill=INK, jit=.3) + plus(210,70))

def clapping():
    hand=[(150,250),(120,212),(112,170),(122,162),(140,190),(138,120),(150,110),(162,122),(166,172),(170,100),(183,92),(194,102),(192,172),(204,112),(217,108),(224,122),(214,184),(232,156),(244,158),(242,176),(218,228),(196,260)]
    other=[(x+70,y+14) for x,y in hand]
    return shape(other, GREEN, jit=.7) + shape(hand, PEACH, jit=.7) + line((96,100),(118,122)) + line((130,58),(142,84)) + line((180,40),(180,68)) + line((300,100),(278,124)) + plus(336,70) + plus(70,196,7)

def fellowship():
    out = shape(box(100,162,92,88,18), PEACH) + line((190,180),(216,186),(214,214),(190,220),w=5) + shape(box(236,162,92,88,18), GREEN) + line((326,180),(352,186),(350,214),(326,220),w=5)
    for x in (128,160,264,296): out += line((x,144),(x-9,124),(x+7,104),(x-2,82),w=3)
    return out + shape(ellipse(214,268,172,18), TAN) + plus(214,72) + plus(60,110,7) + plus(376,120,7)

def friends():
    out = ''
    for x,y,tint in ((96,140,BLUE),(172,118,PEACH),(250,126,GREEN),(324,146,TAN)):
        out += shape([(x-40,y+132),(x-36,y+74),(x,y+50),(x+36,y+74),(x+40,y+132),(x,y+135)], tint) + shape(ellipse(x,y+6,29,31), tint, dx=6, dy=5) + dot(x-10,y+1,3) + dot(x+10,y+1,3) + line((x-11,y+17),(x,y+25),(x+11,y+17))
    return out + line((40,276),(210,278),(384,276)) + shape(heart_pts(210,56,.42), PEACH) + plus(70,66) + plus(356,74)

def envelope():
    return (shape(box(84,108,252,168,16), BLUE) + line((88,116),(210,208),(332,116)) + line((88,270),(176,186),w=2.8) + line((332,270),(244,186),w=2.8) + shape(heart_pts(210,82,.55), PEACH)
            + line((30,150),(62,150)) + line((22,184),(60,184)) + line((34,218),(62,218)) + plus(356,82) + plus(96,62,7))

def stand():
    return (shape([(120,60),(300,60),(318,166),(102,166)], TAN, jit=.8) + line((100,168),(210,170),(320,168),w=7) + line((210,170),(210,262),w=6) + line((210,252),(160,294),w=5) + line((210,252),(260,294),w=5) + line((210,252),(210,296),w=5)
            + ''.join(line((136,y),(210,y-4),(284,y),w=2.4) for y in (90,110,130)) + note(168,126,PEACH,.55) + note(236,120,GREEN,.55,pair=True) + note(62,126,BLUE,.8) + note(356,214,PEACH,.8) + plus(354,76))

def star():
    pts=[(210,48),(238,120),(316,126),(256,176),(276,254),(210,212),(144,254),(164,176),(104,126),(182,120)]
    out = '<path d="M' + ' L'.join(f'{x+9} {y+8}' for x,y in pts) + f'Z" fill="{TAN}"/><path d="M' + ' L'.join(f'{x} {y}' for x,y in pts) + f'Z" fill="#fff" stroke="{INK}" stroke-width="3.6" stroke-linejoin="round"/>'
    return out + line((188,154),(194,148),(200,154)) + line((220,154),(226,148),(232,154)) + line((192,170),(210,184),(228,170)) + plus(80,70) + plus(346,86) + plus(72,224,7) + plus(352,232,7)

def pencil():
    return (shape([(96,74),(268,66),(276,278),(102,284)], BLUE, jit=.8) + ''.join(line((124,y),(180,y-2),(248,y),w=2.8) for y in (116,144,172,200,228))
            + shape([(318,70),(350,92),(270,218),(238,196)], TAN, jit=.6) + shape([(238,196),(270,218),(236,244)], PEACH, jit=.4) + line((236,244),(240,234),w=7) + plus(62,142) + plus(358,190) + plus(320,262,7))

SET = [mic, singers, book, keys, drum, guitar, headphones, bible, praying, candle, heart, dove, church, sunrise, bus, calendar, trumpet, violin, speaker, spotlight, clapping, fellowship, friends, envelope, stand, star, pencil]
for draw in SET:
    random.seed(draw.__name__)
    open(f'public/illustrations/{draw.__name__}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340" width="420" height="340">{draw()}</svg>\n')
