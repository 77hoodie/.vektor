"""Prepare the supplied .vektor_images.zip. Requires Pillow; not a runtime dependency."""
from pathlib import Path
from PIL import Image
import zipfile, sys, io
ROOT=Path(__file__).resolve().parents[1]/'public/assets/characters'
source=Path(sys.argv[1])
with zipfile.ZipFile(source) as z:
    images={Path(n).name:Image.open(io.BytesIO(z.read(n))).convert('RGBA') for n in z.namelist() if n.lower().endswith('.png')}
def tight(im):
    return im.crop(im.getchannel('A').point(lambda x:255 if x>32 else 0).getbbox())
def save(im,path):
    path=ROOT/path; path.parent.mkdir(parents=True,exist_ok=True); im.save(path,optimize=True)
def fit(im,maxsize):
    im=tight(im); im.thumbnail(maxsize,Image.Resampling.LANCZOS); return im
# Origin in the original image, based on the midpoint of the boots, not the weapon.
# The lowered attack stances intentionally have a slightly smaller silhouette height.
settings={'linear':[(.50,388),(.45,359)],'binary':[(.51,388),(.47,330)],'merge':[(.55,388),(.53,344)]}
for name,prefix in [('linear','linear_search'),('binary','binary_search'),('merge','merge_sort')]:
    base=images[prefix+'_base.png']; save(fit(base,(760,1024)),Path(name)/'fullbody.png')
    # Portrait from the top of the master illustration, not the chibi.
    # Close crop to maintain similar face size across the three cards.
    cx={'linear':515,'binary':560,'merge':590}[name]
    icon=base.crop((cx-205,0,cx+205,410)).resize((256,256),Image.Resampling.LANCZOS)
    save(icon,Path(name)/'icon.png')
    for (pose,(anchor,height)) in zip(['idle','attack'],settings[name]):
        im=images[f'{prefix}_chibi_{pose}.png']; bbox=im.getchannel('A').point(lambda x:255 if x>32 else 0).getbbox(); x0,y0,x1,y1=bbox; ax=im.width*anchor-x0; crop=im.crop(bbox); scale=min(height/crop.height, (256-10)/max(ax,1),(256-10)/max(crop.width-ax,1)); resized=crop.resize((round(crop.width*scale),round(crop.height*scale)),Image.Resampling.LANCZOS); canvas=Image.new('RGBA',(512,512));canvas.alpha_composite(resized,(round(256-ax*scale),480-resized.height));save(canvas,Path(name)/(pose+'.png'))
base=images['instrutora_base.png'];save(fit(base,(800,1100)),Path('instructor/fullbody.png'))
save(fit(images['instrutora_dialogo.png'],(880,780)),Path('instructor/dialogue.png'))
sheet=images['instrutora_sheet.png']
# Sheet rows and columns, measured from the supplied 1536 x 1024 composition.
for name,rect in {'neutral':(0,0,510,499),'explaining':(510,0,1047,499),'serious':(1047,0,1536,499),'concerned':(0,499,738,1024),'pleased':(738,499,1536,1024)}.items():
    im=fit(sheet.crop(rect),(500,480)); canvas=Image.new('RGBA',(512,512));canvas.alpha_composite(im,((512-im.width)//2,512-im.height));save(canvas,Path('instructor/expressions')/(name+'.png'))
