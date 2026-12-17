const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');const nodes=new Map(),storage=new Map();function node(){return {children:[],textContent:'',value:'',append(...v){this.children.push(...v)},replaceChildren(){this.children=[]},set className(v){},dataset:{}}}const ctx=vm.createContext({console,TextEncoder,Uint8Array,Uint32Array,DataView,Math,JSON,Date,location:{protocol:'file:'},navigator:{},AbortSignal,setTimeout,clearTimeout,document:{getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},createElement:node,createTextNode:t=>t,querySelectorAll:()=>[]},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});ctx.crypto=require('node:crypto').webcrypto;vm.runInContext(fs.readFileSync('identity.js','utf8'),ctx);vm.runInContext(fs.readFileSync('game.js','utf8'),ctx);vm.runInContext(fs.readFileSync('aiml-data.js','utf8'),ctx);vm.runInContext(fs.readFileSync('aiml.js','utf8'),ctx);if(process.env.AIML_ON==='1')vm.runInContext('AIML_ON=true',ctx);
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

// SIMULATION SPEED: 1440x crosses a day in 60 wall-seconds; lock uses sim time
run('S=initial();S.born=S.lastWall=Date.now();S.seed=3;add("grant",2000)');
run('setSpeed(1440)');let age0=run('S.age');run('settle(S.lastWall+60000)');
assert.ok(run('S.age')-age0>=86399,'speed 1440 crosses a day: '+(run('S.age')-age0));
run('setSpeed(1)');age0=run('S.age');run('settle(S.lastWall+60000)');
assert.ok(Math.abs(run('S.age')-age0-60)<2,'speed 1 is real time');
// STORY BLOCKS: confrontation outranks mission and dialogue
run('S.mission="day1";S.confrontation=true');
assert.equal(run('activeBlock().id'),'confrontation');
run('S.confrontation=false');assert.equal(run('activeBlock().id'),'mission');
run('S.mission=null');assert.equal(run('activeBlock().id'),'dialogue');
// MYA ASSIST: research marks a wrong choice; buy executes when affordable
run('S.mission="day1"');run('doAssist("research")');
let doubted=run('S.researched.day1');assert.ok(doubted&&doubted!==run('missionById("day1").choices[missionById("day1").correct]'),'research doubts a wrong choice');
run('S.mission=null;S.arc=1');run('add("mine",50000)');
let opts=run('assistOptions().map(o=>o.id).join(",")');assert.ok(opts.includes('buy:'),'assist offers gate purchase: '+opts);
let bal0=run('balance()');run('doAssist()');assert.ok(run('balance()')<bal0||run('S.jobs.length')>0,'assist buy executed');
assert.ok(run('S.assists')>=2,'assist counter moves');
assert.equal(run('verify()'),true);

// CONTRIBUTED MATERIAL: day15-20 contracts, transmissions, beats, schemes, epilogues
run('S=initial();S.born=S.lastWall=Date.now();S.seed=5;add("grant",2000)');
tick(4*86400);
assert.ok(run("S.transcript.some(e=>e.t.includes('crossed out the minutes'))"),'stranger transmission fires day 3');
await send('/mission day15');assert.equal(run('S.mission'),'day15');
await send('Use the checked time and keep both slips');assert.equal(run('S.mission'),null);
tick(13*86400-run('S.age'));
await send('/mission day20');await send('Lend the full pass until morning');
assert.equal(run('S.exploit'),1,'lending the full pass counts as exploitation');
await send('Make a pass for that recording only');assert.equal(run('S.autonomy'),1,'respectful contract raises autonomy');
assert.ok(run("S.transcript.some(e=>e.t.includes('bench turned toward the wall'))"),'old contact transmission fires');
assert.ok(run("S.transcript.some(e=>e.t.includes('Return reminder not sent'))"),'dead server transmission fires');
assert.equal(run('beats.every(b=>b.length===8)'),true,'eight beats per chapter');
assert.equal(run("schemes.filter(s=>s.arc===3).length"),3,'three chapter-4 schemes');
assert.equal(run("schemes.filter(s=>s.arc===4).length"),3,'three chapter-5 schemes');
run('S.arc=3;S.schemeId="night-slot";S.schemeStage=1');await send('Refuse — Mya is not a product');
assert.ok(run("S.transcript.some(e=>e.t.includes('put the kettle on'))"),'scheme refusal line lands');
assert.equal(run('verify()'),true);

await send('/donate');assert.ok(run("S.transcript.some(e=>e.t.includes('bc1pf694qwsg6xlm8c0wd6q2uec48fyv3ejd7h3e4vtpkgdmjjqs3mds68x0lz'))"),'donate shows the address');


{
  // regula_core identity + signed chain (plantlab format)
  run("ID=RC.identityFromDict({secret:'0000000000000000000000000000000000000000000000000000000000000001'})");
  assert.equal(run("RC.btcAddress(ID)"),'1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH','secret 1 derives the known BTC address');
  run("S=initial();S.born=S.lastWall=Date.now();ensureGenesis();add('grant',2000);");
  assert.ok(run("verifyRegula().ok"),'genesis + grant blocks verify');
  assert.ok(run("S.rchain.blocks[0].payload.genesis==='CHAMBER_ZERO_SIGNED_DISK_LOCK'"),'genesis tag matches plantlab');
  // identity.dat round-trip + mismatch rejection
  assert.ok(run("RC.identityFromDict(RC.identityDict(ID)).node_id===ID.node_id"),'identity.dat round-trips');
  assert.throws(()=>run("RC.identityFromDict({secret:'0000000000000000000000000000000000000000000000000000000000000001',node_id:'jn1dead'})"),/node_id/,'mismatched identity.dat rejected');
  // tamper a signed block
  run("S.rchain.blocks[1].payload.amount=999999");
  assert.equal(run("verifyRegula().ok"),false,'tampered block fails regula verify');
  run("S.rchain.blocks[1].payload.amount=2000");
  assert.ok(run("verifyRegula().ok"),'restored block verifies again');
  // memory bound: >64 receipts fold into checkpoint, both ledgers still verify
  run("for(let i=0;i<80;i++)add('story',0,'beat'+i)");
  assert.ok(run("S.chain.length<=64&&S.checkpoint.height>0"),'receipts pruned into checkpoint');
  assert.ok(run("S.rchain.blocks.length<=64&&S.rchain.base.height>0"),'blocks pruned into checkpoint');
  assert.ok(run("verify()"),'receipt ledger verifies from checkpoint');
  assert.ok(run("verifyRegula().ok"),'signed chain verifies from checkpoint');
  assert.equal(run("balance()"),2000,'balance survives pruning');
  // old save (no rchain/checkpoint) migrates
  run("let old=initial();delete old.rchain;delete old.checkpoint;S=normalize(old);add('grant',2000);");
  assert.ok(run("verify()"),'legacy save migrates and verifies');
}

// --- AIML assist layer (v3.4.0): assist-only, scenes model-driven ---
run('S=initial();S.born=S.lastWall=Date.now();S.seed=11;ensureGenesis();add("grant",5000)');
assert.equal(run('AIML_ON'),process.env.AIML_ON==='1','toggle default off unless env');
run('AIML_ON=false');
run('doAssist("train:systems")');
assert.ok(run("S.transcript.at(-1).t.includes('queue')"),'OFF assist line is the original');
assert.equal(run("S.chain.some(b=>String(b.item).startsWith('aiml '))"),false,'OFF seals no aiml receipts');
run('AIML_ON=true;S.training=[];S.skillLevels={}');
let hits0=run('__aimlStats.hits');
run('doAssist("train:systems")');
assert.ok(run('__aimlStats.hits')>hits0,'ON train assist hits AIML');
assert.equal(run("S.chain.some(b=>b.item==='aiml train-systems-ch1')"),true,'assist turn sealed');
run('S.mission="day1";S.researched={}');
run('doAssist("research")');
assert.ok(run("S.chain.some(b=>b.item==='aiml research-day1')"),'research AIML sealed');
assert.ok(run('S.researched.day1'),'research still marks doubt');
run('doAssist("hint")');
assert.ok(run("S.chain.some(b=>b.item==='aiml hint-day1')"),'hint AIML sealed');
await send('compare the original notes against the transcription');
assert.equal(run('S.mission'),null,'paraphrase mapped + contract completed');
assert.ok(run("S.chain.some(b=>b.item==='aiml mission-map-day1')"),'mission mapping sealed');
run('S.stall=0;S.gateKey=gateKeyNow()');
let hitsScene=run('__aimlStats.hits'),missesScene=run('__aimlStats.misses');
await send('Tell me more about your memories');
assert.equal(run('__aimlStats.hits'),hitsScene,'scene turn: zero AIML hits');
assert.equal(run('__aimlStats.misses'),missesScene,'scene turn: AIML not consulted');
run('S.arc=3;S.schemeId="seance";S.schemeStage=1;S.turn=3');
await send('how much does it pay');
assert.equal(run('S.schemeStage'),1,'scheme explain keeps stage');
assert.ok(run("S.chain.some(b=>b.item==='aiml scheme-seance-payout')"),'scheme explain sealed');
await send('I refuse this scheme');
assert.equal(run('S.schemeStage'),0,'scheme refusal paraphrase resolves');
assert.ok(run('S.autonomy')>=2,'refusal autonomy applied by game');
run('S=initial();S.born=S.lastWall=Date.now();S.seed=11;ensureGenesis();add("grant",2000);S.turn=3');
run('guide()');
assert.ok(run("S.transcript.some(e=>e.w.includes('GUIDE')&&e.t.includes('/train systems'))"),'AIML guide train line');
assert.equal(run('verify()'),true,'receipts verify with AIML seals');
assert.ok(run('verifyRegula().ok'),'regula verifies with AIML seals');
run('AIML_ON=false');
let aimlReceipts=run("S.chain.filter(b=>String(b.item).startsWith('aiml ')).length");
run('guide()');
assert.equal(run("S.chain.filter(b=>String(b.item).startsWith('aiml ')).length"),aimlReceipts,'OFF guide seals nothing');

console.log('PASS: name, mining, installation delay, skill gating, fitting, six arcs, 14-day lock, final humanoid transfer, 14 daily contracts playable, shuffled contract choices, transcript/history caps, restore, hash tampering, guidance, DELETED/ALONE/SHARED/HOST endings, simulation speed, story-block priority, Mya assist, contributed contracts/transmissions/beats/schemes, regula_core identity/signed chain/checkpoints');})().catch(e=>{console.error(e);process.exitCode=1});
