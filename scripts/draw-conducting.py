"""Draws the beat patterns for the conducting guide, as the conductor sees their own right hand."""
import math, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'conducting'
INK, TINTS = '#161613', ['#e07a55', '#3f9668', '#b8912f', '#4a86b8', '#8a63b0', '#c2556f']
START = (200, 70)

def stroke(a, c1, c2, b, colour, dashed=False):
    # arrowhead sits just short of the numbered dot the stroke lands on
    dx, dy = b[0] - c2[0], b[1] - c2[1]
    n = math.hypot(dx, dy) or 1
    ux, uy = dx / n, dy / n
    tip = (b[0] - ux * 23, b[1] - uy * 23)
    base = (tip[0] - ux * 15, tip[1] - uy * 15)
    wing = lambda s: f'{base[0] - uy * 8 * s:.1f},{base[1] + ux * 8 * s:.1f}'
    dash = ' stroke-dasharray="3 10"' if dashed else ''
    path = f'<path d="M{a[0]} {a[1]} C{c1[0]} {c1[1]} {c2[0]} {c2[1]} {b[0]} {b[1]}" fill="none" stroke="{colour}" stroke-width="5" stroke-linecap="round"{dash}/>'
    return path + ('' if dashed else f'<polygon points="{tip[0]:.1f},{tip[1]:.1f} {wing(1)} {wing(-1)}" fill="{colour}"/>')

def draw(name, title, beats):
    parts, dots, at = [], [], START
    for i, (c1, c2, end) in enumerate(beats):
        parts.append(stroke(at, c1, c2, end, TINTS[i]))
        dots.append(f'<circle cx="{end[0]}" cy="{end[1]}" r="19" fill="#fff" stroke="{TINTS[i]}" stroke-width="5"/><text x="{end[0]}" y="{end[1] + 7}" text-anchor="middle" font-size="21" font-weight="700" fill="{INK}">{i + 1}</text>')
        at = end
    back = stroke(at, (at[0] + 25, at[1] - 70), (START[0] + 45, START[1] + 30), START, '#9a978d', dashed=True)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400" font-family="sans-serif">'
           f'<rect width="400" height="400" rx="28" fill="#f3f1ec"/>'
           f'<text x="24" y="40" font-size="20" font-weight="700" fill="{INK}">{title}</text>'
           f'<circle cx="{START[0]}" cy="{START[1]}" r="8" fill="{INK}"/><text x="{START[0] - 16}" y="{START[1] + 5}" text-anchor="end" font-size="15" fill="#6b6961">start</text>'
           + back + ''.join(parts) + ''.join(dots) +
           f'<text x="200" y="384" text-anchor="middle" font-size="14" fill="#6b6961">Your right hand, as you see it</text></svg>')
    (OUT / f'{name}.svg').write_text(svg)

DOWN = ((212, 140), (200, 230), (200, 325))
draw('two', 'In 2', [DOWN, ((250, 240), (345, 255), (255, 240))])
draw('three', 'In 3', [DOWN, ((210, 240), (260, 300), (320, 295)), ((350, 240), (290, 250), (245, 220))])
draw('four', 'In 4', [DOWN, ((200, 240), (130, 225), (80, 295)), ((110, 215), (260, 215), (325, 295)), ((350, 235), (290, 250), (240, 215))])
draw('six', 'In 6', [DOWN, ((190, 265), (160, 260), (140, 300)), ((130, 255), (90, 250), (65, 290)),
                     ((80, 170), (260, 170), (270, 300)), ((285, 250), (330, 250), (345, 290)), ((360, 225), (290, 240), (245, 215))])
