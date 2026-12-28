"""Generate original fictional architectural concept illustrations, not project photos."""
from pathlib import Path
from math import sin,pi
OUT=Path('public/assets')
def poly(points,fill,stroke='',sw=1,opacity=1):
 coords=' '.join(f'{x:.1f},{y:.1f}' for x,y in points)
 return f'<polygon points="{coords}" fill="{fill}" stroke="{stroke or "none"}" stroke-width="{sw}" opacity="{opacity}"/>'
def line(a,b,color,width=1,opacity=1):
 return f'<path d="M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}" fill="none" stroke="{color}" stroke-width="{width}" opacity="{opacity}"/>'
def pt(q,u,v):
 a,b,c,d=q
 return ((1-v)*((1-u)*a[0]+u*b[0])+v*((1-u)*d[0]+u*c[0]),(1-v)*((1-u)*a[1]+u*b[1])+v*((1-u)*d[1]+u*c[1]))
def panel(q,u0,v0,u1,v1,fill,stroke='',sw=.7):
 return poly([pt(q,u0,v0),pt(q,u1,v0),pt(q,u1,v1),pt(q,u0,v1)],fill,stroke,sw)
def face(q,base,cols,rows,windows=False,accent='#a8b2ac',dark='#304044',fine='#6e7d77'):
 s=poly(q,base,'#1c2727',2)
 for i in range(1,cols):
  s+=line(pt(q,i/cols,0),pt(q,i/cols,1),fine,1,.55)
 for j in range(1,rows):
  s+=line(pt(q,0,j/rows),pt(q,1,j/rows),fine,.8,.55)
 if windows:
  for i in range(cols):
   for j in range(rows):
    u0=(i+.11)/cols;u1=(i+.89)/cols;v0=(j+.16)/rows;v1=(j+.79)/rows
    s+=panel(q,u0,v0,u1,v1,dark,'#18292b',.8)
    s+=panel(q,u0+.008,v0+.008,u1-.008,v0+.025,accent)
    mid=(u0+u1)/2
    s+=line(pt(q,mid,v0),pt(q,mid,v1),'#9aaea6',.7,.55)
    if (i*3+j)%4==0:s+=panel(q,u0+.012,v0+.04,u0+.038,v1-.01,'#9f9675')
 return s
def scene(kind):
 W,H=1000,650
 palettes={
 'hero':('#263336','#b7a584','#795942','#b3ae97','#3b4d4e','#202f31','#ddbc80'),
 'industrial':('#687270','#beb39b','#807d69','#d0c4a9','#455d59','#304444','#e4c990'),
 'workplace':('#b1a794','#ddd0b6','#9c8872','#e7dfc4','#67817d','#283c3e','#e6c59b'),
 'infrastructure':('#59696c','#b6c1b2','#6d8179','#c1c3ae','#344b53','#263a40','#bd9664')
 }
 sky,a,b,c,glass,shadow,sun=palettes[kind]
 out=[f'<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 {W} {H}"><title>Original fictional {kind} architectural concept illustration</title><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{sky}"/><stop offset="1" stop-color="{shadow}"/></linearGradient><linearGradient id="ground" x2="1" y2="1"><stop stop-color="#908a74"/><stop offset="1" stop-color="#253638"/></linearGradient><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32V0H32" stroke="#e4e2cf" opacity=".12" fill="none" stroke-width=".65"/></pattern></defs><rect width="1000" height="650" fill="url(#sky)"/><rect width="1000" height="650" fill="url(#grid)"/>']
 out.append(f'<circle cx="{790 if kind in ("hero","industrial") else 830}" cy="145" r="78" fill="{sun}" opacity=".82"/>')
 out.append(poly([(0,460),(1000,392),(1000,650),(0,650)],'url(#ground)'))
 # faint distant terraces and horizon
 for i in range(8):
  x=i*145-65;y=350+((i*29)%58)
  out.append(poly([(x,460),(x,y+22),(x+84,y),(x+123,y+25),(x+123,460)],shadow,opacity=.45))
 out.append(poly([(115,478),(545,394),(916,474),(1000,583),(492,640)],'#182d2d',opacity=.4))
 for i in range(10):
  out.append(line((-160+i*130,650),(515+i*31,414),'#d3cfb7',1,.23))
 for j in range(5):out.append(line((0,490+j*30),(1000,453+j*37),'#f1e8ce',.8,.24))
 if kind in ('hero','industrial'):
  # high bay industrial hall with long metal-clad facades and folded roof
  front=[(128,267),(662,207),(662,480),(128,526)]
  side=[(662,207),(906,302),(906,511),(662,480)]
  roof=[(128,267),(398,148),(906,302),(662,207)]
  out.append(poly([(119,256),(397,137),(922,291),(909,306),(662,218)],c,'#292f2b',2))
  out.append(face(front,a,13,7,False,fine='#654f3a'))
  out.append(face(side,b,7,6,False,fine='#403c30'))
  # roof ribs and narrow roof glazing strip
  qa=[(135,260),(396,143),(904,295),(664,211)]
  out.append(poly(qa,c,'#514837',1))
  for i in range(1,13):out.append(line(pt(qa,0,i/13),pt(qa,1,i/13),'#7c7861',1.1,.8))
  out.append(panel(front,.025,.07,.975,.105,'#2e4848'))
  for i in range(1,13):
   out.append(line(pt(front,i/13,.07),pt(front,i/13,.105),'#d2d5bb',1,.7))
  # loading bay modules facing forecourt
  for i in range(5):
   u=.055+i*.176
   out.append(panel(front,u,.52,u+.132,.93,'#253537','#222c2c',1.5))
   out.append(panel(front,u+.012,.55,u+.12,.88,'#6c7771'))
   for j in range(7):out.append(line(pt(front,u+.014,.56+j*.048),pt(front,u+.118,.56+j*.048),'#344a47',1.2))
   out.append(panel(front,u-.011,.91,u+.143,.94,'#2b3632'))
  # clerestory and line of vertical I-beam accents
  for i in range(11):
   t=(i+.1)/11
   out.append(panel(front,t,.14,t+.055,.27,glass,'#324544',1))
   out.append(line(pt(front,t+.028,.14),pt(front,t+.028,.27),'#96a99b',1))
  for i in range(1,7):
   u=i/7
   out.append(line(pt(side,u,.02),pt(side,u,.96),'#dfbd80',1.2,.65))
  # connected lower reception volume with glazed wall
  q2=[(92,391),(230,412),(230,543),(92,516)]
  q3=[(230,412),(386,387),(386,505),(230,543)]
  out.append(poly([(85,389),(240,364),(394,382),(230,414)],'#d7c6a0','#514d3b',1.5))
  out.append(face(q2,shadow,4,3,True,'#d7c8a0',glass,'#a6b2a4'))
  out.append(face(q3,glass,5,3,True,'#d7c8a0',shadow,'#a6b2a4'))
  out.append(line((90,390),(230,411),'#d7c6a0',6))
  out.append(line((230,411),(392,384),'#d7c6a0',6))
 elif kind=='workplace':
  # stacked commercial workplace, two wings and planted courtyard
  qa=[(190,178),(500,125),(500,484),(190,530)]
  qb=[(500,125),(700,208),(700,503),(500,484)]
  out.append(poly([(190,178),(391,104),(700,208),(500,125)],c,'#726b60',1))
  out.append(face(qa,a,9,8,True,'#c2cabc',glass,'#746c58'))
  out.append(face(qb,b,6,8,True,'#aebfb6',shadow,'#66685e'))
  # cantilever frames
  for j in range(9):
   out.append(line(pt(qa,0,j/8),pt(qa,1,j/8),'#eee0c4',3,.85))
   out.append(line(pt(qb,0,j/8),pt(qb,1,j/8),'#c3ad90',2.2,.8))
  qc=[(605,322),(844,278),(844,513),(605,548)]
  qd=[(844,278),(937,326),(937,526),(844,513)]
  out.append(poly([(605,322),(700,270),(937,326),(844,278)],c,'#726b60',1))
  out.append(face(qc,'#c5b89d',8,4,True,'#d6d2bc',glass,'#786f5d'))
  out.append(face(qd,b,3,4,True,'#b9c7b7',shadow,'#665f53'))
  out.append(poly([(130,539),(465,495),(570,548),(313,604)],'#b7a97d','#777961',1))
  for x,y in [(137,515),(316,574),(485,529),(562,548),(910,554)]:
   out.append(line((x,y),(x,y-37),'#594b35',4))
   out.append(f'<circle cx="{x}" cy="{y-39}" r="21" fill="#61745f"/><circle cx="{x+10}" cy="{y-48}" r="16" fill="#82906f"/>')
 else:
  # transportation support hub, structural canopy and ribbed transit spine
  qa=[(110,281),(643,190),(643,485),(110,530)]
  qb=[(643,190),(905,282),(905,505),(643,485)]
  out.append(poly([(110,281),(373,140),(905,282),(643,190)],c,'#324d50',1.5))
  out.append(face(qa,a,15,5,False,fine='#687d77'))
  out.append(face(qb,b,8,5,False,fine='#455d61'))
  for i in range(12):
   u=(i+.1)/12
   out.append(panel(qa,u,.18,u+.065,.71,glass,'#223d44',1))
   out.append(line(pt(qa,u+.032,.18),pt(qa,u+.032,.71),'#c8c9b1',1))
  for i in range(6):
   u=(i+.12)/6
   out.append(panel(qb,u,.15,u+.12,.68,glass,'#2b4c55',1))
  # broad pedestrian canopy; thin steel posts and rhythm
  canopy=[(50,391),(639,309),(831,385),(240,473)]
  out.append(poly(canopy,'#d6c4a2','#1d373c',2))
  for i in range(8):
   u=i/7
   out.append(line(pt(canopy,u,0),pt(canopy,u,1),'#819387',1.3))
   x,y=pt(canopy,u,1);out.append(line((x,y),(x,y+99),'#d1c6ad',4))
   out.append(line((x,y+99),(x+6,y+100),'#273638',5))
  out.append(poly([(195,572),(728,495),(809,522),(300,618)],'#b7b7a0','#44595b',1))
  for x in range(260,730,50):out.append(line((x,580-(x-260)*.15),(x+22,585-(x-260)*.15),'#e5dbc5',2))
 # annotate technical detail with corner marks, not fictional statistics
 out.append('<g stroke="#ddd6bd" opacity=".55" fill="none" stroke-width="1"><path d="M30 75V30H75M925 30H970V75M30 575V620H75M925 620H970V575"/><path d="M30 325h18m-9 -9v18M952 325h18m-9 -9v18"/></g>')
 out.append('<g opacity=".38" fill="#f0e3c6">')
 for i in range(24):out.append(f'<rect x="{50+i*16}" y="605" width="1" height="{10 if i%4==0 else 5}"/>')
 out.append('</g></svg>')
 return ''.join(out)
for k in ['hero','industrial','workplace','infrastructure']:(OUT/(k+'.svg')).write_text(scene(k))
