# Gera um único HTML offline com a mesma lógica, interface e renderer2d.
from pathlib import Path
import re, base64, json, sys
root=Path(__file__).parent
src=root/'src'
html=(root/'index.html').read_text()
html=html.replace('<link rel="stylesheet" href="./src/style.css">','<style>'+ (src/'style.css').read_text()+'</style>')
artroot=root/'public/assets/characters'
embedded={p.relative_to(artroot).as_posix():('data:image/jpeg;base64,' if p.suffix=='.jpg' else 'data:image/png;base64,')+base64.b64encode(p.read_bytes()).decode() for p in artroot.rglob('*') if p.suffix in ('.png','.jpg')}
audio_root=root/'public/assets/audio'
audio_files={} if '--silent' in sys.argv else {p.relative_to(audio_root).as_posix():'data:audio/'+('ogg' if p.suffix=='.ogg' else 'wav')+';base64,'+base64.b64encode(p.read_bytes()).decode() for p in audio_root.rglob('*') if p.suffix in ('.ogg','.wav')}
parts=['const EMBEDDED_AUDIO = '+json.dumps(audio_files)+';', 'const EMBEDDED_ART = '+json.dumps(embedded)+';', 'const scenes = '+(src/'dialogues.json').read_text()+';']
for name in ['algorithms.js','level.js','campaign.js','enemies.js','progression.js','environment.js','game.js','art.js','renderer2d.js','dialogue.js','tutorial.js','audio.js','motion.js','preferences.js','lab-model.js','visualizer.js','learning.js','labs.js','main.js']:
    code=(src/name).read_text()
    code=re.sub(r'^import .*?;\s*$', '', code, flags=re.M)
    code=re.sub(r'^export ', '', code, flags=re.M)
    if name=='main.js':
        code=code[:code.index('async function init()')]+"renderer=create2D(canvas,game);$('renderer').textContent=renderer.label;bindCanvas();canvas.tabIndex=0;updateUI();updateMusic();syncInert();requestAnimationFrame(frame);\n"
    parts.append(code)
html=html.replace('<script type="module" src="./src/main.js"></script>','<script type="module">\n'+ '\n'.join(parts)+'\n</script>')
(root/'preview.html').write_text(html)
