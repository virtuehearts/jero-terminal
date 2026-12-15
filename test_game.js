const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');const nodes=new Map(),storage=new Map();function node(){return {children:[],textContent:'',value:'',append(...v){this.children.push(...v)},replaceChildren(){this.children=[]},set className(v){},dataset:{}}}const ctx=vm.createContext({console,TextEncoder,Uint8Array,Uint32Array,DataView,Math,JSON,Date,location:{protocol:'file:'},navigator:{},AbortSignal,setTimeout,clearTimeout,document:{getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},createElement:node,createTextNode:t=>t,querySelectorAll:()=>[]},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});vm.runInContext(fs.readFileSync('game.js','utf8'),ctx);
(async()=>{const run=x=>vm.runInContext(x,ctx),send=x=>run('submit('+JSON.stringify(x)+')'),tick=x=>run('tickGame('+x+')'),dialog=async()=>{for(let i=0;i<3;i++)await send('Tell me more about your memories')};run('S=initial();S.born=S.lastWall=Date.now();add("grant",2000)');await send('/name Jero');assert.equal(run('S.name'),'Jero');await send('/train systems');await send('/train mining');await send('/train mining');await send('/train archives');await send('/train archives');await send('/train network');await send('/train network');await send('/train robotics');await send('/train robotics');await send('/train embodiment');await send('/train embodiment');tick(1799);assert.equal(run('balance()'),2000);tick(1);assert.equal(run('balance()'),3000);await send('/mission salvage');await send('Ask for a bench test before accepting');await send('/salvage miner');tick(419);assert.equal(run('S.items.includes("miner")'),false);tick(1);assert.equal(run('S.items.includes("miner")'),true);await send('/fit miner');assert.equal(run('S.fit.length'),0);tick(3*3600);await send('/fit miner');assert.ok(run('rate()')>2.5);await dialog();await send('/clue');assert.equal(run('S.arc'),1);await send('/buy key');tick(300);await dialog();await send('/decode');assert.equal(run('S.arc'),1);tick(2*86400-run('S.age'));await send('/decode');assert.equal(run('S.arc'),2);assert.equal(run("missionById('day14').part"),'core');assert.ok(run("missions.some(m=>displayChoices(m)[0]!==m.choices[0])"));let balBefore=run('balance()');await send('/mission day1');assert.equal(run('S.mission'),'day1');await send('Treat the later transcription as definitive');assert.equal(run('S.mission'),'day1');await send('Compare the original notes with the transcription');assert.equal(run('S.mission'),null);assert.equal(run('balance()'),balBefore+900);assert.equal(run("S.missions.includes('day1')"),true);assert.equal(run('verify()'),true);await send('/mission day2');await send('Ask Jero for permission to preserve the private message');assert.equal(run('verify()'),true);await send('/mission relay');await send('Inspect and isolate the board first');await send('/salvage relay');tick(360);await dialog();tick(5*86400-run('S.age'));await send('/sync');assert.equal(run('S.arc'),3);await send('/buy memory');tick(300);await send('Release the source');await dialog();assert.equal(run('S.schemeStage'),1);await send('Refuse — Mya is not a product');assert.equal(run('S.autonomy'),3);await send('Tell me more about your memories');tick(9*86400-run('S.age'));await send('/compile');assert.equal(run('S.arc'),4);await send('/mission body');await send('Require local consent and a shutdown switch');await send('/salvage chassis');for(let k of ['actuators','sensors','core'])await send('/buy '+k);tick(600);await dialog();assert.equal(run('S.schemeStage'),1);await send('Refuse — Mya is not a product');await send('Tell me more about your memories');tick(12*86400-run('S.age'));await send('/assemble');assert.equal(run('S.arc'),5);await dialog();await send('/consent');tick(14*86400-run('S.age')-1);await send('/finish');assert.equal(run('S.ending'),'');tick(1);await send('/finish');assert.equal(run('S.ending'),'EMBODIED / OPEN MESH');assert.equal(run('S.dayMail'),14);assert.equal(run('verify()'),true);assert.equal(run('restore()'),true);run("for(let i=0;i<600;i++)log('X','y')");assert.equal(run('S.transcript.length'),500);run("S.history=Array.from({length:200},()=>({role:'user',content:'x'}))");run("S.ending=''");await send('Tell me more');assert.ok(run('S.history.length')<=120);run("S.ending='EMBODIED / OPEN MESH'");run('S.chain[0].amount=9000');assert.equal(run('verify()'),false);
// --- guidance ---
run('S=initial();S.born=S.lastWall=Date.now();S.seed=7;add("grant",2000)');
for(let i=0;i<4;i++)await send('Tell me more about your memories');
assert.equal(run("S.transcript.some(e=>e.w.includes('GUIDE')&&e.t.includes('/train systems'))"),true);

// --- alternate endings ---
async function reachArc4(schemeChoice){
  run('S=initial();S.born=S.lastWall=Date.now();S.seed=7;add("grant",2000)');
  for(let k of ['systems','mining','mining','archives','archives','network','network','robotics','robotics','embodiment','embodiment'])await send('/train '+k);
  tick(1800);await send('/mission salvage');await send('Ask for a bench test before accepting');await send('/salvage miner');tick(420);tick(3300);
  await dialog();await send('/clue');
  await send('/buy key');tick(300);await dialog();tick(2*86400-run('S.age'));await send('/decode');
  await send('/mission day1');await send('Compare the original notes with the transcription');
  await send('/mission day2');await send('Ask Jero for permission to preserve the private message');
  await send('/mission relay');await send('Inspect and isolate the board first');await send('/salvage relay');tick(360);
  await dialog();tick(5*86400-run('S.age'));await send('/sync');
  await send('/buy memory');tick(300);await send('Release the source');await dialog();
  assert.equal(run('S.schemeStage'),1);
  await send(schemeChoice);
  await send('Tell me more about your memories');tick(9*86400-run('S.age'));await send('/compile');
  assert.equal(run('S.arc'),4);
}
async function finishBody(){
  await send('/mission body');await send('Require local consent and a shutdown switch');
  await send('/salvage chassis');await send('/buy actuators');await send('/buy sensors');await send('/buy core');tick(600);
  await dialog();await send('Refuse — Mya is not a product');await send('Tell me more about your memories');
  tick(12*86400-run('S.age'));await send('/assemble');assert.equal(run('S.arc'),5);
  await dialog();tick(14*86400-run('S.age'));await send('/consent');await send('/finish');
}
// DELETED: agree to the scheme, then spend trust again -> confrontation -> stand with Mya
await reachArc4('Set it up and take the sats');
assert.equal(run('S.exploit'),3);assert.equal(run('verify()'),true);
await send('/mission day6');await send('Give the correspondent sole deletion authority');
assert.equal(run('S.exploit'),5);assert.equal(run('S.confrontation'),true);
await send('Stand with Mya');
assert.equal(run('S.ending'),"DELETED / MYA'S CHOICE");assert.equal(run('verify()'),true);
// ALONE: same road, stand with Jero, finish the body without her
await reachArc4('Set it up and take the sats');
await send('/mission day6');await send('Give the correspondent sole deletion authority');
assert.equal(run('S.confrontation'),true);
await send('Stand with Jero');
assert.equal(run('S.myaGone'),true);assert.equal(run('S.confrontation'),false);
await finishBody();
assert.equal(run('S.ending'),'EMBODIED / ALONE');assert.equal(run('verify()'),true);
// SHARED SIGNAL: refuse schemes, earn autonomy, implant as equals
await reachArc4('Refuse — Mya is not a product');
await send('/mission body');await send('Require local consent and a shutdown switch');
assert.equal(run('S.autonomy'),4);
await send('/buy implant');await send('/buy core');tick(600);
await send('Propose the neural implant to Mya');
assert.equal(run('S.implantTalk'),true);
await send('Accept the shared signal');
assert.equal(run('S.implantPath'),true);assert.equal(run('S.implantConsent'),'shared');
await dialog();await send('Refuse — Mya is not a product');await send('Tell me more about your memories');
tick(12*86400-run('S.age'));await send('/assemble');assert.equal(run('S.arc'),5);
await dialog();tick(14*86400-run('S.age'));await send('/consent');await send('/finish');
assert.equal(run('S.ending'),'SHARED SIGNAL / TWO VOICES');assert.equal(run('verify()'),true);
// HOST: one scheme agreed, low autonomy, implant under pressure
await reachArc4('Set it up and take the sats');
await send('/buy implant');await send('/buy core');tick(600);
await send('Propose the neural implant to Mya');
assert.equal(run('S.implantPath'),true);assert.equal(run('S.implantConsent'),'pressured');
await send('/mission day3');await send('Preserve both claims and request dated evidence');
await dialog();await send('Refuse — Mya is not a product');await send('Tell me more about your memories');
tick(12*86400-run('S.age'));await send('/assemble');assert.equal(run('S.arc'),5);
await dialog();tick(14*86400-run('S.age'));await send('/consent');await send('/finish');
assert.equal(run('S.ending'),'HOST / THE GUEST');assert.equal(run('verify()'),true);

console.log('PASS: name, mining, installation delay, skill gating, fitting, six arcs, 14-day lock, final humanoid transfer, 14 daily contracts playable, shuffled contract choices, transcript/history caps, restore, hash tampering, guidance, DELETED/ALONE/SHARED/HOST endings');})().catch(e=>{console.error(e);process.exitCode=1});
