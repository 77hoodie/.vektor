# Gera um único HTML offline com a mesma lógica, interface e renderer2d.
from pathlib import Path
import re
root=Path(__file__).parent
src=root/'src'
html=(root/'index.html').read_text()
html=html.replace('<link rel="stylesheet" href="./src/style.css">','<style>'+ (src/'style.css').read_text()+'</style>')
parts=['const scenes = '+(src/'dialogues.json').read_text()+';']
for name in ['algorithms.js','level.js','game.js','renderer2d.js','dialogue.js','tutorial.js','audio.js','preferences.js','main.js']:
    code=(src/name).read_text()
    code=re.sub(r'^import .*?;\s*$', '', code, flags=re.M)
    code=re.sub(r'^export ', '', code, flags=re.M)
    if name=='main.js':
        code=code[:code.index('async function init()')]+"renderer=create2D(canvas,game);$('renderer').textContent=renderer.label;bindCanvas();canvas.tabIndex=0;updateUI();updateMusic();syncInert();requestAnimationFrame(frame);\n"
    parts.append(code)
html=html.replace('<script type="module" src="./src/main.js"></script>','<script type="module">\n'+ '\n'.join(parts)+'\n</script>')
(root/'preview.html').write_text(html)
