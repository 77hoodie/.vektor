from pathlib import Path
from PIL import Image
import sys
root=Path(__file__).resolve().parents[1]/'public/assets/characters'
src=Path(sys.argv[1])
for kind in ('linear','binary','merge'):
 im=Image.open(next(src.rglob(kind+'_sheet.png'))).convert('RGBA')
 out=root/kind/'expressions';out.mkdir(exist_ok=True)
 for i,name in enumerate(('neutral','explaining','confident','serious','concerned','pleased')):
  x,y=i%3,i//3; cell=im.crop((round(x*im.width/3),round(y*im.height/2),round((x+1)*im.width/3),round((y+1)*im.height/2)))
  cell=cell.resize((512,512),Image.Resampling.LANCZOS);cell.save(out/(name+'.png'),optimize=True)
for name in ('menu_background','laboratory_background'):
 out=root/'backgrounds';out.mkdir(exist_ok=True)
 im=Image.open(next(src.rglob(name+'.png'))).convert('RGB');im.save(out/(name+'.jpg'),quality=90,optimize=True)
