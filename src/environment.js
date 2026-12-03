// A aparência não altera a rota, alcance ou células de implantação.
export const MAP_THEMES={
 receiving:{name:'Área de recebimento',floor:'#50616a',alt:'#465760',rim:'#303f49',belt:'#3b4549',rail:'#b2a27c',mark:'#9cbbc1',machine:'#687b85',accent:'#e3ba70',background:'#17242c',props:['crate','console','crate','pipe']},
 sorting:{name:'Centro de triagem',floor:'#46565a',alt:'#3c4b50',rim:'#26353b',belt:'#333e42',rail:'#a99b75',mark:'#90b4b2',machine:'#536e70',accent:'#8fc7ad',background:'#142326',props:['console','processor','pipe','processor']},
 workshop:{name:'Oficina de manutenção',floor:'#5b5752',alt:'#514c47',rim:'#393b3e',belt:'#414449',rail:'#c19a69',mark:'#b7b2a3',machine:'#786c5c',accent:'#e7ad73',background:'#252429',props:['bench','crate','bench','pipe']},
 processing:{name:'Centro de processamento',floor:'#45556a',alt:'#3c4b5e',rim:'#283444',belt:'#303c4b',rail:'#8eacbd',mark:'#91b5c9',machine:'#4e637c',accent:'#9dc9ed',background:'#152033',props:['server','console','server','pipe']}
};
export function mapTheme(level){return MAP_THEMES[level?.theme]||MAP_THEMES.receiving;}
export function environmentProps(path,theme='receiving'){const occupied=new Set(path.map(([x,z])=>`${x},${z}`)),profile=MAP_THEMES[theme]||MAP_THEMES.receiving;const props=[];for(let x=1;x<11;x++){if(x%3!==2&&!occupied.has(`${x},0`))props.push({x,z:0,kind:profile.props[(x-1)%profile.props.length]});if(x%3!==0&&!occupied.has(`${x},6`))props.push({x,z:6,kind:profile.props[(x+1)%profile.props.length]});}return props;}
// Segmentos curtos a partir do centro de cada célula: nas curvas, as duas metades
// se encontram, sem invadir o quadrado adjacente ou alterar a lógica.
export function beltSegments(path,index){const [x,z]=path[index];return [path[index-1],path[index+1]].filter(Boolean).map(([nx,nz])=>({dx:nx-x,dz:nz-z}));}
export function tileColor(theme,type,index,x,z,pathLength){return index===0?'#815b4c':index===pathLength-1?'#3a6985':type==='path'?theme.belt:type==='blocked'?theme.rim:(x+z)%2?theme.floor:theme.alt;}
// Apenas renderização: o relógio de parede permite terminar o efeito mesmo
// após a última consulta de uma onda. IDs reiniciados não reaproveitam sprites.
export function createRetirementView(){let generation=-1;const times=new Map();return (game,now)=>{if(generation!==game.generation){generation=game.generation;times.clear();}const present=new Set(game.neutralized.map(e=>e.id));for(const id of times.keys())if(!present.has(id))times.delete(id);return game.neutralized.flatMap(e=>{if(!times.has(e.id))times.set(e.id,now);const age=(now-times.get(e.id))/450;return age<1?[{...e,retiring:true,age}]:[];});};}
