/* AIML assist layer for Jero Terminal v3.4.0 — "Instant Mya".
   Assist-only by design (Jero's pick): Mya's assist panel lines, scheme
   free-input mapping, mission paraphrase mapping, and guide lines answer
   instantly from this archive. Story scenes, dialogue, transmissions and
   endings stay model-driven — scene turns never consult AIML.
   Matcher: exact + Content-Dice near-match (ported from the Mya04 demo
   matcher, proven at 1,364 patterns), filtered by game-state conditions,
   with seeded anti-repeat variant selection.
   Effects are whitelist-only: bounded trust/autonomy/exploit deltas, applied
   at most once per category. AIML can never buy, install, open a gate,
   grant consent, or end the game; the game state machine stays
   authoritative. Assist turns seal via add('story',0,'aiml <id>'). */
'use strict';
const AIML_GLOBAL=(typeof window!=='undefined'?window:globalThis);
const CATS=((typeof AIML_DATA!=='undefined'?AIML_DATA:(typeof window!=='undefined'?window.AIML_DATA:null))||{}).categories||(typeof AIML_CATS!=='undefined'?AIML_CATS:[]);
const AIML_STOP=new Set(("WHAT IS THE OF A AN AND OR HOW DID WAS WERE DOES DO CAN COULD "+
 "WHEN WHERE WHO WHY WHICH THAT THIS IT ITS IN ON FOR TO WITH BY FROM AS AT BE BEEN ARE "+
 "YOUR YOU ME MY WE OUR THEY HE SHE HIS HER THEIR THERE HERE ABOUT INTO OVER UNDER "+
 "TELL PLEASE I AM IM DONT WHATS THATS").split(" "));
function aimlNow(){return (typeof performance!=='undefined'&&performance.now)?performance.now():Date.now()}
function aimlNorm(s){return String(s||'').toUpperCase().replace(/['’]/g,'').replace(/[^A-Z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function aimlToks(s){return new Set(aimlNorm(s).split(' ').filter(t=>t&&!AIML_STOP.has(t)))}
function aimlDice(aToks,bToks){if(!aToks.size||!bToks.size)return 0;let n=0;for(const t of aToks)if(bToks.has(t))n++;const dice=2*n/(aToks.size+bToks.size);const contain=n/Math.min(aToks.size,bToks.size);return (contain>=0.99&&dice>=0.34)?Math.max(dice,0.65):dice}
AIML_GLOBAL.__aimlStats={hits:0,misses:0,lat:[],log:[]};
function aimlStats(){return AIML_GLOBAL.__aimlStats}
function aimlCondOK(c){
  if(!c)return true;
  const day=Math.floor(S.age/86400);
  if(c.arc!==undefined){if(Array.isArray(c.arc)){if(S.arc<c.arc[0]||S.arc>c.arc[1])return false}else if(S.arc!==c.arc)return false}
  if(c.turnMin!==undefined&&S.turn<c.turnMin)return false;
  if(c.turnMax!==undefined&&S.turn>c.turnMax)return false;
  if(c.dayMin!==undefined&&day<c.dayMin)return false;
  if(c.dayMax!==undefined&&day>c.dayMax)return false;
  if(c.trustMin!==undefined&&S.trust<c.trustMin)return false;
  if(c.trustMax!==undefined&&S.trust>c.trustMax)return false;
  if(c.exploitMin!==undefined&&S.exploit<c.exploitMin)return false;
  if(c.exploitMax!==undefined&&S.exploit>c.exploitMax)return false;
  if(c.autonomyMin!==undefined&&S.autonomy<c.autonomyMin)return false;
  if(c.autonomyMax!==undefined&&S.autonomy>c.autonomyMax)return false;
  if(c.schemeStage!==undefined&&S.schemeStage!==c.schemeStage)return false;
  if(c.schemeId!==undefined&&S.schemeId!==c.schemeId)return false;
  if(c.mission!==undefined){if(c.mission===true&&!S.mission)return false;if(c.mission===false&&S.mission)return false;if(typeof c.mission==='string'&&S.mission!==c.mission)return false}
  if(c.itemsHas&&!c.itemsHas.every(k=>S.items.includes(k)))return false;
  if(c.itemsLacks&&!c.itemsLacks.every(k=>!S.items.includes(k)))return false;
  if(c.skill){for(const k in c.skill)if((S.skillLevels[k]||0)<c.skill[k])return false}
  if(c.balanceMin!==undefined&&balance()<c.balanceMin)return false;
  if(c.balanceMax!==undefined&&balance()>c.balanceMax)return false;
  if(c.stallMin!==undefined&&S.stall<c.stallMin)return false;
  if(c.myaGone!==undefined&&S.myaGone!==c.myaGone)return false;
  if(c.implantPath!==undefined&&S.implantPath!==c.implantPath)return false;
  if(c.branch!==undefined&&S.branch!==c.branch)return false;
  if(c.gateOpen!==undefined){const open=remainingGate().length===0&&S.turn>=3;if(open!==c.gateOpen)return false}
  return true;
}
let _aimlIndex=null;
function aimlIndex(){
  if(_aimlIndex)return _aimlIndex;
  _aimlIndex=CATS.map(c=>({...c,_norm:aimlNorm(c.pattern),_toks:aimlToks(c.pattern),_alts:(c.alts||[]).map(a=>({norm:aimlNorm(a),toks:aimlToks(a)}))}));
  return _aimlIndex;
}
function aimlSeen(){if(!S.aimlSeen||typeof S.aimlSeen!=='object')S.aimlSeen={};return S.aimlSeen}
function aimlPickVariant(cat){
  const seen=aimlSeen();const key=cat.id;
  const counts=cat.variants.map((v,i)=>seen[key+':'+i]||0);
  const min=Math.min(...counts);
  const cand=cat.variants.map((v,i)=>i).filter(i=>counts[i]===min);
  let h=(S.seed||0);const str=key+':'+(seen[key+':n']||0);
  for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))%9973;
  const pick=cand[Math.abs(h)%cand.length];
  seen[key+':'+pick]=(seen[key+':'+pick]||0)+1;seen[key+':n']=(seen[key+':n']||0)+1;
  return cat.variants[pick];
}
function aimlFill(text){
  const sc=schemes.find(s=>s.id===S.schemeId);
  return String(text).replaceAll('{name}',S.name).replaceAll('{balance}',balance().toLocaleString())
    .replaceAll('{payout}',sc?sc.payout.toLocaleString():'0')
    .replaceAll('{gate}','/'+arcs[S.arc].gate).replaceAll('{chapter}',arcs[S.arc].title);
}
function aimlSeal(cat){add('story',0,'aiml '+(typeof cat==='string'?cat:cat.id))}
function aimlApplyEffects(cat){
  if(!S.aimlFx||typeof S.aimlFx!=='object')S.aimlFx={};
  const e=cat.effects||{};const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  if(!S.aimlFx[cat.id]){
    if(e.trust)S.trust+=clamp(e.trust,-2,2);
    if(e.autonomy)S.autonomy+=clamp(e.autonomy,-2,2);
    if(e.exploit)S.exploit+=clamp(e.exploit,-2,2);
    S.aimlFx[cat.id]=1;
  }
  aimlSeal(cat); /* sealed receipt + regula block via add() */
}
function aimlMatchRaw(text,kinds,filterFn){
  const t0=aimlNow();
  const nq=aimlNorm(text),qToks=aimlToks(text);
  const cats=aimlIndex().filter(c=>(!kinds||kinds.includes(c.kind||'assist'))&&aimlCondOK(c.cond)&&(!filterFn||filterFn(c)));
  let best=null;
  for(const c of cats){
    let score=0;
    if(c._norm===nq||c._alts.some(a=>a.norm===nq))score=1;
    else score=Math.max(aimlDice(qToks,c._toks),...c._alts.map(a=>aimlDice(qToks,a.toks)),0);
    if(score>=0.6){
      const spec=c._toks.size+(c.cond?Object.keys(c.cond).length:0);
      const cand={cat:c,score,spec};
      if(!best||cand.score>best.score||(cand.score===best.score&&(cand.spec>best.spec||((c.priority||0)>(best.cat.priority||0)))))best=cand;
    }
  }
  return {best,ms:aimlNow()-t0};
}
function aimlCount(text,res){
  const st=aimlStats();
  if(res.best){st.hits++;st.lat.push(res.ms);st.log.push({t:text,id:res.best.cat.id,score:+res.best.score.toFixed(2),ms:+res.ms.toFixed(2)})}
  else{st.misses++;st.log.push({t:text,id:null,ms:+res.ms.toFixed(2)})}
  if(st.log.length>200)st.log.splice(0,st.log.length-200);
  return res.best;
}
function aimlMatch(text,kinds){return aimlCount(text,aimlMatchRaw(text,kinds))}
/* Assist preview (render-time): does an AIML line cover this option?
   No stats, no variant pick — execution happens in doAssist. */
function aimlAssistPreview(assistId,matchText){
  if(S.myaGone)return null;
  const r=aimlMatchRaw(matchText||assistId.replace(/[:]/g,' '),['assist']);
  return r.best?r.best.cat.id:null;
}
/* Assist execution: pick a variant, seal the turn, return Mya's line. */
function aimlAssistExec(assistId,matchText){
  if(S.myaGone){aimlCount(matchText||assistId,{best:null,ms:0});return null}
  const m=aimlMatch(matchText||assistId.replace(/[:]/g,' '),['assist']);
  if(!m)return null;
  const v=aimlPickVariant(m.cat);
  const line=Array.isArray(v.lines)?v.lines[0]:v;
  aimlSeal(m.cat);
  return {text:aimlFill(line.text||line),id:m.cat.id,score:m.score};
}
/* Scheme free-input: map paraphrases to a resolution or an explanatory
   answer. Resolution still goes through resolveScheme(); AIML never
   applies scheme effects itself. Resolve mappings are consequential, so
   they demand stronger evidence than explanations: an exact phrase, a
   high score, or containment on a distinctive (non-generic) token.
   Generic dialogue ("tell me more about your memories") must never
   accidentally resolve a scheme. */
const AIML_GENERIC=new Set("MORE TELL PLEASE THINK WAIT OKAY OK YES GO DO IT NOW THEN JUST REALLY THING THINGS STUFF".split(" "));
function aimlResolveOK(text,m){
  if(m.score>=0.8)return true;
  const nq=aimlNorm(text),qToks=aimlToks(text),c=m.cat;
  if(c._norm===nq||c._alts.some(a=>a.norm===nq))return true;
  const sets=[c._toks,...c._alts.map(a=>a.toks)];
  for(const s of sets){
    let overlap=[...s].filter(t=>qToks.has(t));
    if(!overlap.length)continue;
    const contain=overlap.length/Math.min(s.size,qToks.size);
    if(contain>=0.99&&overlap.some(t=>t.length>=4&&!AIML_GENERIC.has(t)))return true;
  }
  return false;
}
function aimlScheme(text){
  let r=aimlMatchRaw(text,['scheme']);
  let m=r.best;
  if(m&&m.cat.variants.some(v=>v.resolve)&&!aimlResolveOK(text,m)){
    r=aimlMatchRaw(text,['scheme'],c=>!c.variants.some(v=>v.resolve));
    m=r.best;
  }
  m=aimlCount(text,{best:m,ms:r.ms});
  if(!m)return null;
  const v=aimlPickVariant(m.cat);
  if(v.resolve){aimlSeal(m.cat);return {resolve:v.resolve,id:m.cat.id}}
  const lines=Array.isArray(v.lines)?v.lines:[v];
  for(const l of lines)log(l.who||'MYA',aimlFill(l.text),l.cls||'');
  aimlApplyEffects(m.cat);
  return {scene:true,id:m.cat.id};
}
/* Mission free-input: paraphrase -> nearest mission choice (game still
   judges). Mapping seals an assist receipt. */
function aimlMissionChoice(text,m){
  const t0=aimlNow();
  const qToks=aimlToks(text),nq=aimlNorm(text);let best=null;
  for(const ch of displayChoices(m)){
    const score=aimlNorm(ch)===nq?1:aimlDice(qToks,aimlToks(ch));
    if(score>=0.6&&(!best||score>best.score))best={choice:ch,score};
  }
  const st=aimlStats();
  if(best){st.hits++;st.lat.push(aimlNow()-t0);st.log.push({t:text,id:'mission-map-'+m.id,score:+best.score.toFixed(2)});add('story',0,'aiml mission-map-'+m.id)}
  else{st.misses++;st.log.push({t:text,id:null})}
  return best?best.choice:null;
}
/* Guide: semantic key from gate state (mirrors guideLine's own logic),
   matched against guide categories; fallback GUIDE HELP. */
function aimlGuideKey(){
  if(S.turn<3)return 'guide talk';
  const missing=remainingGate();
  if(!missing.length)return 'guide open';
  const m=missing[0];
  if(m.startsWith('calendar'))return 'guide calendar';
  if(m.startsWith('install '))return 'guide install '+m.slice(8);
  if(m.startsWith('complete a contract'))return 'guide contract';
  if(m.includes('consent'))return 'guide consent';
  const sk=Object.keys(skills).find(k=>m.startsWith(skills[k].name));
  if(sk)return 'guide train '+sk;
  return 'guide help';
}
function aimlGuide(){
  if(S.myaGone){aimlCount('guide',{best:null,ms:0});return null}
  const key=aimlGuideKey();
  let r=aimlMatchRaw(key,['guide']);
  if(!r.best&&key!=='guide help')r=aimlMatchRaw('guide help',['guide']);
  const m=aimlCount(key,r);
  if(!m)return null;
  const v=aimlPickVariant(m.cat);const line=Array.isArray(v.lines)?v.lines[0]:v;
  aimlSeal(m.cat);
  return {who:line.who||'MYA',text:aimlFill(line.text||line),id:m.cat.id};
}
