from PIL import Image
from pathlib import Path
import sys
source=Path(sys.argv[1]); root=Path(__file__).resolve().parents[1]/'public/assets/characters'
def save_rgba(im,path):
 p=root/path;p.parent.mkdir(parents=True,exist_ok=True);im.save(p,optimize=True)
def tight(im):
 return im.crop(im.getchannel('A').point(lambda a:255 if a>32 else 0).getbbox())
base=tight(Image.open(source/'instrutora_base_v2.png').convert('RGBA'));base.thumbnail((760,1024),Image.Resampling.LANCZOS);save_rgba(base,Path('instructor/fullbody.png'))
sheet=Image.open(source/'instrutora_sheet_v2.png').convert('RGBA')
for i,exp in enumerate(('neutral','explaining','confident','serious','concerned','pleased')):
 x,y=i%3,i//3;im=tight(sheet.crop((x*sheet.width//3,y*sheet.height//2,(x+1)*sheet.width//3,(y+1)*sheet.height//2)));im.thumbnail((500,480),Image.Resampling.LANCZOS);c=Image.new('RGBA',(512,512));c.alpha_composite(im,((512-im.width)//2,512-im.height));save_rgba(c,Path('instructor/expressions')/(exp+'.png'))
 if i==0:save_rgba(c,Path('instructor/dialogue.png'))
for f in source.glob('*.png'):
 if f.stem.startswith('instrutora'):continue
 im=Image.open(f).convert('RGB');im.thumbnail((1920,1080),Image.Resampling.LANCZOS);p=root/'illustrations'/(f.stem+'.jpg');p.parent.mkdir(parents=True,exist_ok=True);im.save(p,quality=90,optimize=True,progressive=True,subsampling=0)
