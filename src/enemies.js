// Width is measured in grid cells, including transparent padding. Low silhouettes preserve faces.
export const ENEMY_ART={light:{name:'Drone leve',file:'enemy_light_drone.png',size:.77,lift:.12},route:{name:'Drone de rota',file:'enemy_route_drone.png',size:.82,lift:.13},cargo:{name:'Robô carregador',file:'enemy_cargo_robot.png',size:.85,lift:0},boss:{name:'Unidade modular',file:'enemy_boss.png',size:1.16,lift:0}};
export function enemyKind(spec){return spec.kind||(spec.sorted?'route':spec.q>=12?'cargo':'light');}
export function remaining(e){return e.modules?e.modules.reduce((n,m)=>n+m.keys.length,0):e.keys.length;}
export function totalQueries(e){return e.modules?e.modules.reduce((n,m)=>n+m.total,0):e.total;}
export function enemyFraction(e){return remaining(e)/Math.max(1,totalQueries(e));}
export function enemyHeight(e,clock){const lift=ENEMY_ART[e.kind]?.lift||0;return lift?lift+.025*Math.sin(clock*5+e.id):0;}
