from pathlib import Path
import base64,json,re
p=Path('.')
s=p.joinpath('index.html').read_text();assets={f.stem:'data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() for f in p.joinpath('assets').glob('*.webp')}
s=s.replace("url('assets/title.webp')","url('"+assets['title']+"')")
# put sources into an asset map once; initial static art can be set by JS
s=re.sub(r'src="assets/(\w+)\.webp"',r'data-inline-asset="\1"',s)
pre='<script>const EMBED_ASSETS='+json.dumps(assets,separators=(',',':'))+';document.querySelectorAll("[data-inline-asset]").forEach(e=>e.src=EMBED_ASSETS[e.dataset.inlineAsset]);</script>'
s=s.replace('<script src="music.js"></script>',pre+'<script>'+p.joinpath('music.js').read_text()+'</script>')
s=s.replace('<script src="identity.js"></script>','<script>'+p.joinpath('identity.js').read_text()+'</script>')
s=s.replace('<script src="game.js"></script>','<script>'+p.joinpath('game.js').read_text()+'</script>')
s=s.replace('<script src="aiml-data.js"></script>','<script>'+p.joinpath('aiml-data.js').read_text()+'</script>')
s=s.replace('<script src="aiml.js"></script>','<script>'+p.joinpath('aiml.js').read_text()+'</script>')
d=p.joinpath('deluxe.js').read_text().replace("'assets/'+asset+'.webp'","EMBED_ASSETS[asset]")
s=s.replace('<script src="deluxe.js"></script>','<script>'+d+'</script>')
Path('jero-terminal-the-source-v3.html').write_text(s)
