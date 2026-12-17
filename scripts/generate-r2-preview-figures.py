"""Original, schematic respiratory physiology teaching illustrations (R2).
Not patient records or anatomical reconstructions. Reproducible with matplotlib.
Symbols are language-independent; localized explanations and sources are in
public/r2-media-previews.js. Figure data are illustrative, not diagnostic.
"""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Rectangle, Circle, Ellipse, FancyArrowPatch
from pathlib import Path
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':14,'axes.spines.top':False,'axes.spines.right':False})
OUT=Path(__file__).resolve().parents[1]/'public/assets/review-r2'
OUT.mkdir(exist_ok=True)
BG='#f5f8fb'; NAVY='#16334a'; BLUE='#276b9c'; RED='#c64b50'; GREEN='#188879'; GRAY='#617585'; GOLD='#d19a36'
def fig():
 f=plt.figure(figsize=(9,5.3),facecolor=BG);return f
def lab(ax,x,y,s,**kw): ax.text(x,y,s,color=NAVY,ha='center',va='center',**kw)
def arrow(ax,a,b,color=BLUE,lw=2.8):
 ax.add_patch(FancyArrowPatch(a,b,arrowstyle='-|>',mutation_scale=19,color=color,lw=lw))
def box(ax,x,y,w,h,label,fc='#e5eef5',ec=BLUE,fs=15):
 ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle="round,pad=0.018,rounding_size=0.035",facecolor=fc,edgecolor=ec,lw=1.9))
 lab(ax,x+w/2,y+h/2,label,fontsize=fs)
def simple():
 f=fig(); ax=f.add_axes([.055,.09,.89,.82]);ax.set(xlim=(0,10),ylim=(0,5));ax.set_aspect('equal');ax.axis('off');return f,ax
def save(f,mid):
 f.savefig(OUT/f'module-{mid:02}.png',dpi=140,facecolor=BG,bbox_inches='tight',pad_inches=.22);plt.close(f)
# 4: signed alveolar pressure relative to atmosphere; volume phase opposed to airflow pressure sign.
f=fig(); ax=f.add_axes([.12,.15,.82,.72]); t=np.linspace(0,2*np.pi,240);p=-np.sin(t)
ax.plot(t/(2*np.pi),p,color=BLUE,lw=3,label='ΔPᴬ'); ax.plot(t/(2*np.pi),(1-np.cos(t))/2,color=GREEN,lw=3,label='V')
ax.axhline(0,color=GRAY,lw=1);ax.axvspan(0,.5,color='#d8eef1',alpha=.45);ax.axvspan(.5,1,color='#f4e3df',alpha=.42)
ax.set(xticks=[0,.5,1],xticklabels=['0','½','1'],yticks=[-1,0,1],yticklabels=['−','0','+'],xlabel='t / T',ylabel='ΔPᴬ , V (relative)')
ax.text(.25,1.2,'I',ha='center',fontsize=18,color=NAVY);ax.text(.75,1.2,'II',ha='center',fontsize=18,color=NAVY);ax.set_ylim(-1.2,1.34);ax.legend(loc='lower right',frameon=False);save(f,4)
# 6: idealized laminar tube cross sections with area and r^-4 relation.
f,ax=simple()
for y,r,ratio in [(3.4,.65,'R₀'),(1.1,.325,'16 R₀')]:
 ax.add_patch(FancyBboxPatch((1,y-r),5,2*r,boxstyle="round,pad=0.01,rounding_size=0.15",fc='#d9e9ef',ec=BLUE,lw=2.2))
 arrow(ax,(1.4,y),(5.6,y),GREEN);ax.add_patch(Circle((7.3,y),r,fc='#d9e9ef',ec=BLUE,lw=2))
 arrow(ax,(7.3,y),(7.3+r,y),GRAY,1.5);lab(ax,8.9,y,ratio,fontsize=19,weight='bold')
lab(ax,7.3,4.65,'r',fontsize=17);lab(ax,7.3,2.2,'r/2',fontsize=17);lab(ax,4.5,.25,'R ∝ 1/r⁴   (η, L = const)',fontsize=16);save(f,6)
# 9: equal gradient/area, barriers of differing thickness; normalized Fick flux.
f,ax=simple()
for x,thick,j in [(1.2,.35,'J₀'),(6.1,.70,'½ J₀')]:
 ax.add_patch(Rectangle((x-.6,1),1.3,3,fc='#dceeee',ec=GREEN,lw=1.5))
 ax.add_patch(Rectangle((x+.7,1),thick,3,fc='#e7bda6',ec='#a35e43',lw=1.5))
 ax.add_patch(Rectangle((x+.7+thick,1),1.3,3,fc='#e0e9f7',ec=BLUE,lw=1.5))
 for yy in [1.5,2,2.5,3,3.5]:
  ax.add_patch(Circle((x,yy),.10,fc=GREEN,ec='none'))
 ax.add_patch(Circle((x+1.4+thick,2.5),.10,fc=BLUE,ec='none'))
 arrow(ax,(x+.25,2.5),(x+1.2+thick,2.5),NAVY)
 lab(ax,x+.7+thick/2,4.28,'d' if thick<.5 else '2d',fontsize=18)
 lab(ax,x+.7+thick/2,.54,j,fontsize=19,weight='bold')
lab(ax,5,.15,'J ∝ D · A · ΔP / d',fontsize=17);save(f,9)
# 12: pulmonary circulation sequence; conceptual boxes, direction not anatomical map.
f,ax=simple()
box(ax,.4,1.9,1.6,1.25,'RV','#dce9f9',BLUE,21)
box(ax,3.03,3.25,3.9,1.15,'PA → CAP → PV','#edf4f5',GREEN,19)
# Capillary schematic using dots underneath, not an anatomy diagram
for i in range(7):
 ax.add_patch(Circle((3.5+.49*i,2.8),.12,fc=plt.cm.coolwarm(i/6),ec='white',lw=1))
arrow(ax,(2,2.7),(3.02,3.65),BLUE);arrow(ax,(6.95,3.65),(8,2.7),RED)
box(ax,8,1.9,1.6,1.25,'LA','#fae4e3',RED,21)
lab(ax,5,1.5,'O₂ ↑    CO₂ ↓',fontsize=19)
lab(ax,5,.5,'PVR = (mPAP − PAWP) / Q',fontsize=17)
save(f,12)
# 15: tissue capillary / RBC chloride shift with bicarbonate route.
f,ax=simple();ax.add_patch(FancyBboxPatch((2.3,.75),5.25,3.6,boxstyle='round,pad=.08,rounding_size=.45',fc='#fbe7e4',ec=RED,lw=2.4))
lab(ax,5,3.8,'CO₂ + H₂O ⇌ H₂CO₃',fontsize=19);lab(ax,5,2.7,'⇌ H⁺ + HCO₃⁻',fontsize=19)
lab(ax,1,3.7,'CO₂',fontsize=18);arrow(ax,(1.55,3.65),(2.25,3.65),GRAY)
arrow(ax,(7.6,2.65),(9.1,2.65),GREEN);lab(ax,8.7,3.02,'HCO₃⁻',fontsize=17)
arrow(ax,(9.1,1.5),(7.6,1.5),BLUE);lab(ax,8.7,1.16,'Cl⁻',fontsize=18);lab(ax,4.9,1.2,'Hb + H⁺',fontsize=17);save(f,15)
# 16: respiratory and metabolic directions, fixed other component.
f=fig();ax=f.add_axes([.13,.16,.80,.73]);x=np.linspace(20,60,180)
for h,c in [(18,BLUE),(24,GREEN),(30,RED)]:
 ax.plot(x,6.1+np.log10(h/(.03*x)),lw=2.8,color=c,label=f'[HCO₃⁻] {h} mmol/L')
ax.set(xlabel='PaCO₂ (mmHg)',ylabel='pH',yticks=[7.0,7.2,7.4,7.6,7.8]);ax.grid(alpha=.2);ax.scatter([40],[6.1+np.log10(24/(.03*40))],c=NAVY,s=70,zorder=6);ax.legend(frameon=False,fontsize=11);save(f,16)
# 18: lung stretch reflex pathway, symbolic nodes; suppress inspiration.
f,ax=simple()
# paired lungs and airway schematic
ax.add_patch(Ellipse((1.1,3.1),1.1,2.1,fc='#e1ecf1',ec=BLUE,lw=2));ax.add_patch(Ellipse((2.4,3.1),1.1,2.1,fc='#e1ecf1',ec=BLUE,lw=2))
ax.plot([1.75,1.75,1.1],[4.5,3.8,3.45],color=GRAY,lw=3);ax.plot([1.75,2.4],[3.8,3.45],color=GRAY,lw=3);lab(ax,1.75,1.65,'↑ Vᴸ',fontsize=20)
box(ax,3.15,2.55,1.55,1,'SAR','#e9f3f2',GREEN);box(ax,5.3,2.55,1.55,1,'NTS','#e7edf5',BLUE);box(ax,7.55,2.55,2,1,'↓ I','#f9ece4',RED,20)
arrow(ax,(2.96,3.05),(3.12,3.05));arrow(ax,(4.72,3.05),(5.27,3.05),GREEN);arrow(ax,(6.87,3.05),(7.52,3.05),RED);lab(ax,5,3.85,'n. X',fontsize=18);lab(ax,5,.7,'Vᴸ ↑   →   Tᵢ ↓',fontsize=19);save(f,18)
# 19: central and peripheral chemoreflex, not proportional gain graph.
f,ax=simple();box(ax,.2,3.3,2.05,1,'PaCO₂ ↑','#e2eef6',BLUE);box(ax,3.2,3.3,2.05,1,'pH(CSF) ↓','#e2eef6',BLUE)
box(ax,.2,.8,2.05,1.5,'PaO₂ ↓\npHₐ ↓\nPaCO₂ ↑','#f6e9e3',RED,14);box(ax,3.2,.9,2.05,1.25,'CB / AB','#f6e9e3',RED)
box(ax,6.2,2.2,1.55,1.25,'BRG','#edf3f0',GREEN,13);box(ax,8.55,2.2,1.2,1.25,'V̇ᴱ ↑','#e1f2e9',GREEN,18)
arrow(ax,(2.27,3.8),(3.17,3.8));arrow(ax,(5.27,3.8),(6.17,3.17));arrow(ax,(2.27,1.52),(3.17,1.52),RED);arrow(ax,(5.27,1.52),(6.17,2.48),RED);arrow(ax,(7.77,2.82),(8.52,2.82),GREEN);save(f,19)
# 23: fixed closed gas, fixed temperature, Boyle relation.
f,ax=simple()
for x,v,p,pressure in [(1.1,3.1,'P₀','V₀'),(6.2,1.55,'2P₀','V₀/2')]:
 ax.add_patch(Rectangle((x,1.05),2.5,3.2,fc='white',ec=NAVY,lw=2))
 ax.add_patch(Rectangle((x+.04,1.09),2.42,v-.04,fc='#dcecf4',ec='none'))
 ax.add_patch(Rectangle((x,1.05+v),2.5,.15,fc=NAVY))
 for k in range(12):
  xx=x+.3+(k%4)*.61; yy=1.3+(k//4)*(v-.45)/3
  ax.add_patch(Circle((xx,yy),.075,fc=BLUE,ec='none'))
 lab(ax,x+1.25,.55,p+' · '+pressure,fontsize=17)
 arrow(ax,(x+1.25,4.65),(x+1.25,1.25+v),RED)
lab(ax,5,.05,'P · V = const  (T, n = const)',fontsize=18);save(f,23)
# 24: volume-time curves, hypothetical data, never diagnostic examples.
f=fig();ax=f.add_axes([.12,.15,.83,.73]);t=np.linspace(0,10,450);a=4.2*(1-np.exp(-t/0.47));b=4.2*(1-np.exp(-t/1.65))
ax.plot(t,a,lw=3,color=GREEN,label='A');ax.plot(t,b,lw=3,color=RED,label='B');ax.axvline(1,color=GRAY,ls='--',lw=1.5);ax.axhline(4.2,color=GRAY,ls=':',lw=1.3);ax.scatter([1,1],[4.2*(1-np.exp(-1/.47)),4.2*(1-np.exp(-1/1.65))],c=[GREEN,RED]);ax.text(1.09,1.1,'FEV₁',color=NAVY);ax.text(8.5,4.36,'FVC',color=NAVY);ax.set(xlabel='t (s)',ylabel='V (L)',xlim=(0,10),ylim=(0,4.8));ax.grid(alpha=.2);ax.legend(frameon=False,loc='lower right');save(f,24)
# 25: quantitative examples from the independent saturation/content teaching model.
f=fig();ax=f.add_axes([.15,.17,.77,.7]);ca=[1.34*15*.98+.003*100,1.34*8*.98+.003*100];y=[c*5*10 for c in ca];ax.bar([0,1],y,width=.55,color=[GREEN,RED]);ax.set(xticks=[0,1],xticklabels=['Hb = 15 g/dL','Hb = 8 g/dL'],ylabel='DO₂ (mL/min)',ylim=(0,1180));ax.grid(axis='y',alpha=.18)
for i,v in enumerate(y):ax.text(i,v+30,f'{v:.0f}',ha='center',fontsize=18,color=NAVY,weight='bold')
ax.text(.5,1115,'SaO₂ = 98%  ·  PaO₂ = 100 mmHg  ·  CO = 5 L/min',ha='center',fontsize=12,color=NAVY);save(f,25)
