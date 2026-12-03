import * as pc from 'playcanvas';
import {COLS,ROWS,OPERATORS} from './level.js';
import {ENEMY_ART,enemyFraction,enemyHeight} from './enemies.js';
import {environmentProps,mapTheme,beltSegments,tileColor,createRetirementView} from './environment.js';
import {art,SPRITE_SIZE,FOOT_Y,spritePose,spriteFacing} from './art.js';
export function create3D(canvas,game){
  const app=new pc.Application(canvas,{graphicsDeviceOptions:{antialias:true,alpha:false}});
  app.setCanvasFillMode(pc.FILLMODE_NONE);app.setCanvasResolution(pc.RESOLUTION_AUTO);
  const camera=new pc.Entity('Camera');camera.addComponent('camera',{projection:pc.PROJECTION_ORTHOGRAPHIC,orthoHeight:4.6,clearColor:new pc.Color(.064,.098,.118),nearClip:.1,farClip:100});camera.setPosition(5.5,15,13);camera.lookAt(5.5,0,3);app.root.addChild(camera);
  app.scene.ambientLight=new pc.Color(.52,.52,.52);
  const light=new pc.Entity('Light');light.addComponent('light',{type:'directional',color:new pc.Color(1,.96,.87),intensity:1.1});light.setEulerAngles(45,30,0);app.root.addChild(light);
  const materials=new Map();function material(hex){if(materials.has(hex))return materials.get(hex);const m=new pc.StandardMaterial();m.diffuse=new pc.Color().fromString(hex);m.shininess=12;m.update();materials.set(hex,m);return m;}
  function primitive(name,type,x,y,z,sx,sy,sz,color,parent=app.root){const e=new pc.Entity(name);e.addComponent('render',{type,material:material(color)});e.setLocalScale(sx,sy,sz);e.setLocalPosition(x,y,z);parent.addChild(e);return e;}
  // Textured planes are camera-facing; transparent pixels do not cover the board.
  // Keep a primitive fallback until each pair of textures is ready.
  const spriteMaterials=new Map(),textureTasks=[];
  function loadTexture(url,callback){textureTasks.push(new Promise(resolve=>{const timer=setTimeout(resolve,8000);app.assets.loadFromUrl(url,'texture',(err,asset)=>{try{callback(err,asset);}finally{clearTimeout(timer);resolve();}});}));}
  for(const type of Object.keys(OPERATORS))for(const pose of ['idle','attack']){
    const key=type+'/'+pose;
    loadTexture(art(key+'.png'),(err,asset)=>{
      if(err||!asset?.resource){console.warn('Sprite indisponível:',key,err);return;}
      const m=new pc.StandardMaterial();m.diffuse=new pc.Color(0,0,0);m.emissive=new pc.Color(1,1,1);
      m.emissiveMap=asset.resource;m.opacityMap=asset.resource;m.opacityMapChannel='a';
      m.blendType=pc.BLEND_NONE;m.alphaTest=.35;m.depthWrite=true;m.cull=pc.CULLFACE_NONE;m.update();
      spriteMaterials.set(key,m);
    });
  }
  for(const [kind,cfg] of Object.entries(ENEMY_ART))loadTexture(art('enemies/'+cfg.file),(err,asset)=>{if(err||!asset?.resource)return;const m=new pc.StandardMaterial();m.diffuse=new pc.Color(0,0,0);m.emissive=new pc.Color(1,1,1);m.emissiveMap=asset.resource;m.opacityMap=asset.resource;m.opacityMapChannel='a';m.blendType=pc.BLEND_NONE;m.alphaTest=.35;m.depthWrite=true;m.cull=pc.CULLFACE_NONE;m.update();spriteMaterials.set('enemy/'+kind,m);});
  const tileType=(x,z)=>game.tileType(x,z);let tiles=[],mapRoot=null,activePath=null,activeTheme=null,rollers=[],indicators=[];
  function buildMap(){if(mapRoot)mapRoot.destroy();mapRoot=new pc.Entity('Industrial facility');app.root.addChild(mapRoot);tiles=[];rollers=[];indicators=[];const PATH=game.level.path,theme=mapTheme(game.level);activePath=PATH;activeTheme=game.level.theme;camera.camera.clearColor=new pc.Color().fromString(theme.background);
    primitive('Foundation','box',5.5,-.30,3,12.2,.36,7.2,theme.rim,mapRoot);
    for(let z=0;z<ROWS;z++)for(let x=0;x<COLS;x++){const type=tileType(x,z),i=PATH.findIndex(p=>p[0]===x&&p[1]===z),base=tileColor(theme,type,i,x,z,PATH.length);const e=primitive(`Tile ${x},${z}`,'box',x,-.11,z,.975,.20,.975,base,mapRoot);tiles.push({x,z,type,e,base});
      if(type==='deploy'){for(const a of [-1,1])for(const b of [-1,1]){primitive('Pad marking','box',x+a*.34,.005,z+b*.41,.17,.012,.025,theme.mark,mapRoot);primitive('Pad marking','box',x+a*.41,.005,z+b*.34,.025,.012,.17,theme.mark,mapRoot);}}
      if(i>=0){for(const {dx,dz} of beltSegments(PATH,i)){for(const side of [-1,1])primitive('Belt rail','box',x+dx*.24+dz*side*.30,.015,z+dz*.24+dx*side*.30,dx?.48:.035,.04,dz?.48:.035,theme.rail,mapRoot);for(let j=0;j<3;j++){const r=primitive('Belt roller','box',x,.009,z,dx?.027:.51,.012,dz?.027:.51,'#74858a',mapRoot);rollers.push({r,x,z,dx,dz,j});}}
      if(i===0||i===PATH.length-1){const color=i===0?'#b9856a':'#7cb5d0';for(const dz of [-.38,.38]){primitive('Gate rail','box',x,.07,z+dz,.86,.14,.10,color,mapRoot);primitive('Gate post','box',x,.20,z+dz,.13,.40,.12,theme.machine,mapRoot);const lamp=primitive('Gate indicator','box',x,.41,z+dz,.10,.025,.10,color,mapRoot);indicators.push(lamp);}}else{const [nx,nz]=PATH[i+1];const arrow=primitive('Direction','cone',x,.035,z,.13,.20,.13,'#cad0c7',mapRoot);arrow.setEulerAngles(nz>z?90:nz<z?-90:0,0,nx>x?-90:nx<x?90:0);}}
    }
    for(const p of environmentProps(PATH,game.level.theme)){const {x,z,kind}=p;if(kind==='pipe'){for(const dz of [-.22,0,.22]){const pipe=primitive('Pipe','cylinder',x,.12,z+dz,.15,.72,.15,'#87989e',mapRoot);pipe.setEulerAngles(0,0,90);}continue;}const height=kind==='server'?.40:kind==='processor'?.30:.23;primitive(kind,'box',x,height/2,z,.72,height,.55,theme.machine,mapRoot);primitive('Machine trim','box',x,height+.01,z,.75,.035,.58,theme.rim,mapRoot);if(kind==='crate'){primitive('Cargo strap','box',x,height+.03,z,.10,.022,.57,theme.accent,mapRoot);}else{for(let j=0;j<(kind==='server'?4:2);j++){primitive('Vent','box',x-.08,height*(j+1)/(kind==='server'?5:3),z+.281,.39,.025,.014,theme.rim,mapRoot);}const lamp=primitive('Status lamp','box',x+.25,height*.8,z+.29,.075,.055,.025,theme.accent,mapRoot);indicators.push(lamp);if(kind==='bench')primitive('Work surface','box',x,height+.035,z,.78,.04,.64,'#b3a08a',mapRoot);else primitive('Display','box',x,height+.035,z,.28,.02,.21,theme.accent,mapRoot);}}
  }buildMap();
  const guideBox=primitive('Training target','box',0,.018,0,.94,.033,.94,'#c6a75d');guideBox.enabled=false;
  const hoverBox=primitive('Hover','box',0,.015,0,.89,.035,.89,'#a6c896');hoverBox.enabled=false;
  const entities=new Map(),beams=new Map(),flashes=[],particles=[];let w=0,h=0,generation=-1;const retirement=createRetirementView();
  function resize(){const r=canvas.getBoundingClientRect();if(Math.abs(w-r.width)<.5&&Math.abs(h-r.height)<.5)return;if(r.width<2||r.height<2)return;w=r.width;h=r.height;app.resizeCanvas(Math.round(w),Math.round(h));camera.camera.orthoHeight=Math.max(3.85,7.05/(w/h));}
  function addUnit(unit,kind){
    const root=new pc.Entity(`${kind} ${unit.id}`);app.root.addChild(root);
    let body,bar,fill,sprite,fallback,arrival;
    if(kind==='operator'){
      const c=OPERATORS[unit.type].color;
      primitive('Base','cylinder',0,.045,0,.76,.08,.76,'#24343a',root);
      primitive('Ring','cylinder',0,.09,0,.61,.025,.61,c,root);
      fallback=new pc.Entity('Fallback');root.addChild(fallback);
      body=primitive('Operator','cylinder',0,.42,0,.48,.58,.48,c,fallback);
      primitive('Head','box',0,.76,0,.42,.2,.42,'#d1d9d1',fallback);
      sprite=primitive('Billboard','plane',0,0,0,SPRITE_SIZE,1,SPRITE_SIZE,'#ffffff',root);sprite.enabled=false;
      arrival=primitive('Deployment pulse','cylinder',0,.018,0,.8,.018,.8,c,root);
    }else{const cfg=ENEMY_ART[unit.kind]||ENEMY_ART.light;body=primitive('Data','box',0,.21,0,.48,.42,.48,unit.sorted?'#76b9d2':'#c27a76',root);sprite=primitive('Enemy billboard','plane',0,0,0,cfg.size,1,cfg.size,'#ffffff',root);sprite.enabled=false;primitive('Enemy shadow','cylinder',0,.013,0,cfg.size*.62,.014,cfg.size*.42,'#263238',root);bar=primitive('Bar','box',0,.04,.39,cfg.size*.62,.025,.055,'#26353a',root);fill=primitive('Pending','box',0,.055,.39,cfg.size*.62,.025,.055,'#cae7ac',root);bar.enabled=fill.enabled=!unit.modules;}
    const obj={root,body,bar,fill,kind,sprite,fallback,arrival,born:performance.now(),facing:1};entities.set(unit.id,obj);return obj;
  }
  function updateSprite(o,entity,enemy){
    if(enemy)entity.facing=spriteFacing(entity.facing,enemy.x,o.x);
    const pose=spritePose(o,game.clock),mat=spriteMaterials.get(o.type+'/'+pose)||spriteMaterials.get(o.type+'/idle');
    entity.sprite.enabled=!!mat;entity.fallback.enabled=!mat;
    if(!mat)return;
    entity.sprite.render.material=mat;
    entity.sprite.setRotation(camera.getRotation());entity.sprite.rotateLocal(90,0,0);
    entity.sprite.setLocalScale(entity.facing*SPRITE_SIZE,1,SPRITE_SIZE);
    const lift=SPRITE_SIZE*(FOOT_Y-.5),recoil=pose==='attack'&&!(o.job?.kind==='sort'||o.job?.kind==='index')?-.035*entity.facing:0;
    const bob=pose==='idle'?.012*Math.sin(game.clock*4+o.id):0;
    const up=camera.up;
    entity.sprite.setPosition(o.x+up.x*lift+recoil,.105+up.y*lift+bob,o.z+up.z*lift);
  }
  function draw(selected,hover,inspect){if(activePath!==game.level.path||activeTheme!==game.level.theme)buildMap();if(generation!==game.generation){generation=game.generation;for(const e of entities.values())e.root.destroy();entities.clear();for(const b of beams.values())b.destroy();beams.clear();}const ghosts=retirement(game,performance.now());for(const {r,x,z,dx,dz,j} of rollers){const t=(j+.25+(game.clock*1.8)%1)/3*.48;r.setLocalPosition(x+dx*t,.009,z+dz*t);}for(let i=0;i<indicators.length;i++)indicators[i].enabled=(i+Math.floor(game.clock*2))%4!==0;guideBox.enabled=!!game.guideCell;if(game.guideCell)guideBox.setPosition(game.guideCell.x,.025,game.guideCell.z);resize();const focus=selected&&hover&&tileType(hover.x,hover.z)==='deploy'?{...hover,type:selected}:game.operators.find(o=>inspect?.kind==='operator'&&o.id===inspect.id);for(const t of tiles){const active=focus&&t.type==='path'&&Math.hypot(t.x-focus.x,t.z-focus.z)<=OPERATORS[focus.type].range;t.e.render.material=material(active?'#789575':t.base);}hoverBox.enabled=!!(selected&&hover&&tileType(hover.x,hover.z)==='deploy'&&!game.operators.some(o=>o.x===hover.x&&o.z===hover.z)&&(!game.guideCell||hover.x===game.guideCell.x&&hover.z===game.guideCell.z));if(hoverBox.enabled)hoverBox.setPosition(hover.x,.02,hover.z);
    const live=new Set();for(const [kind,items] of [['operator',game.operators],['enemy',[...game.enemies,...ghosts]]])for(const u of items){live.add(u.id);let e=entities.get(u.id);if(e&&e.kind!==kind){e.root.destroy();entities.delete(u.id);e=null;}e=e||addUnit(u,kind);e.root.setPosition(u.x,0,u.z);if(kind==='enemy'){const cfg=ENEMY_ART[u.kind]||ENEMY_ART.light,mat=spriteMaterials.get('enemy/'+u.kind);e.body.enabled=!mat;e.sprite.enabled=!!mat;const path=game.level.path,idx=Math.min(path.length-2,Math.floor(u.distance)),dx=path[idx+1][0]-path[idx][0];if(dx)e.facing=dx>0?1:-1;if(mat){e.sprite.render.material=mat;e.sprite.setRotation(camera.getRotation());e.sprite.rotateLocal(90,0,0);e.sprite.setLocalScale(e.facing*cfg.size,1,cfg.size);const lift=cfg.size*(FOOT_Y-.5),up=camera.up;e.sprite.setPosition(u.x+up.x*lift,.025+up.y*lift+enemyHeight(u,game.clock),u.z+up.z*lift);}if(u.retiring){const scale=1-u.age*.72;e.sprite.setLocalScale(e.facing*cfg.size*scale,1,cfg.size*scale);e.body.setLocalScale(.48*scale,.42*scale,.48*scale);e.bar.enabled=false;e.fill.enabled=false;}else{e.bar.enabled=e.fill.enabled=!u.modules;}const f=u.retiring?0:enemyFraction(u),width=cfg.size*.62;e.fill.setLocalScale(Math.max(.01,width*f),.025,.055);e.fill.setLocalPosition(-width/2+width*f/2,.055,.39);}}
    for(const [id,e] of entities)if(!live.has(id)){e.root.destroy();entities.delete(id);}
    for(const o of game.operators){const enemy=game.target(o.job?.enemyId);const entity=entities.get(o.id);updateSprite(o,entity,enemy);const age=(performance.now()-entity.born)/450;entity.arrival.enabled=age<1;if(age<1)entity.arrival.setLocalScale(.65+age*.55,.018,.65+age*.55);let beam=beams.get(o.id);if(enemy){if(!beam){beam=primitive('Processing effect','box',0,0,0,.04,.04,1,OPERATORS[o.type].color);beams.set(o.id,beam);}const phase=(game.clock+o.id*.067)% .34;beam.enabled=(o.job?.kind==='sort'||o.job?.kind==='index')||phase<.12;beam.render.material=material(OPERATORS[o.type].color);if((o.job?.kind==='sort'||o.job?.kind==='index')){const size=.35+phase*1.7;beam.setPosition(enemy.x,.12,enemy.z);beam.setEulerAngles(0,game.clock*150,0);beam.setLocalScale(size,.035,size);}else{const t=phase/.12;beam.setPosition(o.x+(enemy.x-o.x)*t,.47,o.z+(enemy.z-o.z)*t);beam.lookAt(enemy.x,.47,enemy.z);beam.setLocalScale(.045,.045,Math.max(.06,Math.hypot(o.x-enemy.x,o.z-enemy.z)*.23));}}else{if(beam)beam.enabled=false;}}
    for(const [id,b] of beams)if(!game.operators.some(o=>o.id===id)){b.destroy();beams.delete(id);}
    // Reutiliza entidades para os pulsos; tempo acompanha a simulação.
    let particleIndex=0;game.effects.forEach((fx,i)=>{let f=flashes[i];if(!f){f=primitive('Completed','cylinder',0,.035,0,1,.045,1,'#cae7ac');flashes.push(f);}f.enabled=true;f.render.material=material(OPERATORS[fx.type].color);f.setPosition(fx.x,.035,fx.z);const t=1-(fx.until-game.clock)/.45,scale=.35+t*.65;f.setLocalScale(scale,.025,scale);for(let j=0;j<(fx.kind==='sorted'||fx.kind==='indexed'?0:fx.kind==='resolved'?9:4);j++){let p=particles[particleIndex];if(!p){p=primitive('Impact particle','sphere',0,0,0,.09,.09,.09,OPERATORS[fx.type].color);particles.push(p);}particleIndex++;p.enabled=true;p.render.material=material(OPERATORS[fx.type].color);const a=j*2.399;p.setPosition(fx.x+Math.cos(a)*t*.65,.25+Math.sin(t*Math.PI)*.5,fx.z+Math.sin(a)*t*.65);const size=.09*(1-t)+.015;p.setLocalScale(size,size,size);}});for(let i=game.effects.length;i<flashes.length;i++)flashes[i].enabled=false;for(let i=particleIndex;i<particles.length;i++)particles[i].enabled=false;
  }
  function pick(clientX,clientY){const r=canvas.getBoundingClientRect(),x=clientX-r.left,y=clientY-r.top;const a=camera.camera.screenToWorld(x,y,camera.camera.nearClip),b=camera.camera.screenToWorld(x,y,camera.camera.farClip),delta=b.clone().sub(a);const t=-a.y/delta.y;const p=a.clone().add(delta.mulScalar(t));let enemy=null,best=Infinity;for(const e of game.enemies){const screen=camera.camera.worldToScreen(new pc.Vec3(e.x,.3,e.z));const d=Math.hypot(screen.x-x,screen.y-y);if(d<Math.max(13,w/32)&&d<best){best=d;enemy=e;}}let operator=null,opBest=Infinity;for(const o of game.operators){const screen=camera.camera.worldToScreen(new pc.Vec3(o.x,.5,o.z));const d=Math.hypot(screen.x-x,screen.y-y);if(d<Math.max(15,w/29)&&d<opBest){opBest=d;operator=o;}}return {x:Math.round(p.x),z:Math.round(p.z),enemy,operator};}
  resize();app.start();return {draw,pick,ready:Promise.all(textureTasks),label:'PlayCanvas · 3D',destroy:()=>app.destroy()};
}
