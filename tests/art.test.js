import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spritePose,spriteFacing,portrait,art} from '../src/art.js';
const root=new URL('../public/assets/characters/',import.meta.url);
function png(path){const bytes=readFileSync(new URL(path,root));assert.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a');assert.equal(bytes[25],6);return [bytes.readUInt32BE(16),bytes.readUInt32BE(20)];}
test('seis poses RGBA e cinco expressões compartilham 512 x 512',()=>{for(const type of ['linear','binary','merge']){for(const pose of ['idle','attack'])assert.deepEqual(png(`${type}/${pose}.png`),[512,512]);png(`${type}/icon.png`);png(`${type}/fullbody.png`);}for(const expression of ['neutral','explaining','serious','concerned','pleased'])assert.deepEqual(png(`instructor/expressions/${expression}.png`),[512,512]);png('instructor/fullbody.png');png('instructor/dialogue.png');});
test('pose depende da simulação e preserva o estado de ordenação',()=>{const op={id:0,type:'linear',job:null};assert.equal(spritePose(op,0),'idle');op.job={};assert.equal(spritePose(op,0),'attack');assert.equal(spritePose(op,.2),'idle');op.type='merge';assert.equal(spritePose(op,.2),'attack');op.job=null;assert.equal(spritePose(op,.2),'idle');});
test('orientação conserva direção quando o alvo está alinhado',()=>{assert.equal(spriteFacing(1,0,1),-1);assert.equal(spriteFacing(-1,2,1),1);assert.equal(spriteFacing(-1,1,1),-1);});
test('retratos têm fallback e caminho relativo',()=>{assert.equal(portrait('unknown'),art('instructor/expressions/neutral.png'));assert.match(portrait('serious'),/serious\.png$/);});
