// Illustrations are local, with stable IDs. CGs unlock with inspections or old campaign saves.
export const ILLUSTRATIONS=[
 {id:'key_visual_lina',title:'Anexo de testes',caption:'Lina · arte principal',type:'linear'},
 {id:'promo_zerone',title:'Reconhecimento',caption:'Zerone',type:'binary'},
 {id:'promo_maji',title:'Depois do expediente',caption:'Maji',type:'merge'},
 {id:'promo_awa',title:'Intervalo',caption:'Awa',type:'bubble'},
 {id:'promo_komi',title:'Manutenção',caption:'Komi',type:'insertion'},
 {id:'promo_hyo',title:'Um pequeno experimento',caption:'Hyo',type:'hash'},
 {id:'promo_lina_zerone',title:'Ronda',caption:'Lina e Zerone'},
 {id:'promo_komi_awa',title:'Ferramentas emprestadas',caption:'Komi e Awa'},
 {id:'promo_hyo_maji',title:'Mais um teste',caption:'Hyo e Maji'},
 {id:'story_lina_drone',title:'Primeira inspeção',caption:'Lina e drone leve',inspection:'light',stage:'01-01'},
 {id:'story_maji_cargo',title:'Preparação da carga',caption:'Maji e robô carregador',inspection:'cargo',stage:'01-03'}
];
export const illustrationPath=id=>'illustrations/'+id+'.jpg';
export function galleryAvailable(item,seen,progress){return !item.inspection||seen.has(item.inspection)||!!progress[item.stage];}
export function contextualArt(type,stage){if(stage==='01-04')return 'promo_lina_zerone';if(stage==='02-04')return 'promo_hyo_maji';if(stage==='02-01')return 'promo_komi_awa';return ILLUSTRATIONS.find(x=>x.type===type)?.id||'key_visual_lina';}
const INSPECTION_KEY='vektor.inspections.v1';
export const INSPECTION_IDS=['light','route','cargo','hash','boss'];
export function readInspections(storage){try{const data=JSON.parse(storage?.getItem(INSPECTION_KEY)||'[]');return new Set(Array.isArray(data)?data.filter(x=>INSPECTION_IDS.includes(x)):[]);}catch{return new Set();}}
export function saveInspection(storage,seen,id){if(!INSPECTION_IDS.includes(id))return;seen.add(id);try{storage?.setItem(INSPECTION_KEY,JSON.stringify([...seen]));}catch{}}
export const STAGE_INSPECTIONS={'01-01':'light','01-02':'route','01-03':'cargo','01-04':'boss','02-03':'hash'};
