// Scene-local seconds, evaluated from the current render frame (never wall clock).
export const actions=['person_fall','people_walk','car_move','train_move','helicopter_move','flood_rise','gas_visual','ambulance_move'];
export function cueFor(scene,action){return scene.cues?.find(c=>c.action===action)}
export function cueProgress(scene,action,t,fallback=0){const c=cueFor(scene,action);return c?Math.max(0,Math.min(1,(t-c.at)/c.duration)):fallback}
export function cueTime(scene,action,t){const c=cueFor(scene,action);return c?Math.max(0,Math.min(c.duration,t-c.at)):t}
export function activeLine(scene,t){return [...(scene.cues??[])].sort((a,b)=>b.at-a.at).find(c=>c.line&&t>=c.at)?.line??scene.caption}
