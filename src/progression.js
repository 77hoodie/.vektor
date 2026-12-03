const SAVE_KEY='vektor.campaign.v1';
export function readCampaign(storage){try{const a=JSON.parse(storage?.getItem(SAVE_KEY)||'{}');return Object.fromEntries(CAMPAIGN.filter(l=>Number.isInteger(a[l.id])&&a[l.id]>=1&&a[l.id]<=3).map(l=>[l.id,a[l.id]]));}catch{return {};}}
export function stageUnlocked(progress,index){return index===0||!!progress[CAMPAIGN[index-1].id];}
export function awardStars(hp,max){return hp<=0?0:hp===max?3:hp>=Math.ceil(max/2)?2:1;}
export function saveStage(storage,progress,id,stars){if(!CAMPAIGN.some(l=>l.id===id)||stars<1||stars>3)return;progress[id]=Math.max(progress[id]||0,stars);try{storage?.setItem(SAVE_KEY,JSON.stringify(progress));}catch{}}
import {CAMPAIGN,formationLimit} from './campaign.js';
const STORY_KEY='vektor.story.v1';
export function readStory(storage){try{const x=JSON.parse(storage?.getItem(STORY_KEY)||'[]');return new Set(Array.isArray(x)?x.filter(id=>typeof id==='string'&&/^0[12]-0[1-4]-(before|after)$/.test(id)):[]);}catch{return new Set();}}
export function rememberScene(storage,records,id){records.add(id);try{storage?.setItem(STORY_KEY,JSON.stringify([...records]));}catch{}}
export function validTeam(level,team){return Array.isArray(team)&&team.length>0&&team.length<=formationLimit(level)&&new Set(team).size===team.length&&team.every(t=>level.allowed.includes(t))&&team.some(t=>['linear','binary','hash'].includes(t))&&team.some(t=>['linear','hash'].includes(t)) ;}
