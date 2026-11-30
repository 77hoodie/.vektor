from PIL import Image
from pathlib import Path
import sys
src=Path(sys.argv[1]); root=Path(__file__).resolve().parents[1]/'public/assets/characters'
def load(name): return Image.open(src/(name+'.png')).convert('RGBA')
def tight(im): return im.crop(im.getchannel('A').point(lambda x:255 if x>32 else 0).getbbox())
def fit(im,size):
 im=tight(im); im.thumbnail(size,Image.Resampling.LANCZOS); return im
def save(im,path):
 p=root/path;p.parent.mkdir(parents=True,exist_ok=True);im.save(p,optimize=True)
for name in ('bubble','insertion','hash'):
 base=load(name+'_base');save(fit(base,(760,1024)),Path(name)/'fullbody.png')
 sheet=load(name+'_sheet')
 for i,exp in enumerate(('neutral','explaining','confident','serious','concerned','pleased')):
  x,y=i%3,i//3; im=fit(sheet.crop((x*sheet.width//3,y*sheet.height//2,(x+1)*sheet.width//3,(y+1)*sheet.height//2)),(500,480)); canvas=Image.new('RGBA',(512,512));canvas.alpha_composite(im,((512-im.width)//2,512-im.height));save(canvas,Path(name)/'expressions'/(exp+'.png'))
  if i==0:
   icon=im.crop((0,0,im.width,min(im.height,im.width)));icon.thumbnail((256,256),Image.Resampling.LANCZOS);c=Image.new('RGBA',(256,256));c.alpha_composite(icon,((256-icon.width)//2,0));save(c,Path(name)/'icon.png')
 for pose in ('idle','attack'):
  im=load(name+'_chibi_'+pose);bbox=im.getchannel('A').point(lambda x:255 if x>32 else 0).getbbox();crop=im.crop(bbox); # use center of feet measured in bottom band, ignoring weapon/drone
  foot=im.getchannel('A').crop((0,bbox[3]-max(1,int(crop.height*.09)),im.width,bbox[3])).point(lambda x:255 if x>64 else 0).getbbox();ax=(foot[0]+foot[2])/2-bbox[0] if foot else crop.width/2
  scale=min(388/crop.height,246/max(ax,1),246/max(crop.width-ax,1));res=crop.resize((round(crop.width*scale),round(crop.height*scale)),Image.Resampling.LANCZOS);c=Image.new('RGBA',(512,512));c.alpha_composite(res,(round(256-ax*scale),480-res.height));save(c,Path(name)/(pose+'.png'))
