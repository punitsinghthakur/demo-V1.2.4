export const profiles={
 historical:{speed:.96,pause:.32,emphasis:.99},
 suspense:{speed:.91,pause:.48,emphasis:1.02},
 emotional:{speed:.90,pause:.43,emphasis:.98},
 informative:{speed:1.02,pause:.22,emphasis:1.0}
};
export function deliveryPlan(lines,profile='historical',explicit){
 if(!Object.hasOwn(profiles,profile)) throw Error('Unknown storytelling profile');
 const p=profiles[profile];
 if(!Array.isArray(lines)||!lines.length)throw Error('Narration lines required');
 if(explicit!==undefined&&(!Array.isArray(explicit)||explicit.length!==lines.length))throw Error('Delivery plan must have one group per action line');
 return lines.map((line,i)=>{
  // Keep complete thoughts together, rather than word-by-word synthesis.
  const parts=explicit?.[i]??[{text:line,speed:1,pauseAfter:p.pause}];
  if(!Array.isArray(parts)||!parts.length)throw Error('Empty delivery group');
  const normalized=x=>x.replace(/[\s।.!?,…]+/gu,'');
  if(explicit&&normalized(parts.map(x=>x.text??'').join(' '))!==normalized(line))throw Error('Delivery plan must preserve the script words');
  return parts.map((q,j)=>{
   if(typeof q.text!=='string'||!q.text.trim()||!/[\u0900-\u097f]/u.test(q.text)||/[A-Za-z0-9]/u.test(q.text))throw Error('Speak in Devanagari Hindi; spell numbers and names');
   const speed=q.speed??1,pauseAfter=q.pauseAfter??p.pause,gain=q.gain??1;
   if(!Number.isFinite(speed)||speed<.82||speed>1.15||!Number.isFinite(pauseAfter)||pauseAfter<0||pauseAfter>.9||!Number.isFinite(gain)||gain<.85||gain>1.12)throw Error('Invalid delivery speed, pause, or emphasis');
   return {text:q.text.trim(),speed:speed*p.speed,pauseAfter,gain:gain*p.emphasis,lineIndex:i,phraseIndex:j};
  })
 });
}
