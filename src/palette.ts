import type {Config,Scene3D} from './types';
const schemes={
 vibrant:{sky:'#7ec8ed',horizon:'#e4f4d0',far:'#789eae',mid:'#508578',grass:'#527d37',leaf:'#33834c',water:'#389fba',stone:'#a7a18b',roof:['#c96842','#397f9e','#c7a34b','#427e63']},
 warm:{sky:'#e6ab76',horizon:'#ffdfab',far:'#c09a89',mid:'#89956e',grass:'#8d9250',leaf:'#727b39',water:'#62a4ae',stone:'#c6a77f',roof:['#b55b37','#8a6757','#d99e4d','#51796b']},
 disaster:{sky:'#506d8b',horizon:'#a0b7b9',far:'#69889a',mid:'#537b79',grass:'#476c51',leaf:'#386d58',water:'#947957',stone:'#aaa99a',roof:['#bd6950','#467e96','#d5ae64','#508a77']},
 night:{sky:'#172c53',horizon:'#47678b',far:'#435d7c',mid:'#304957',grass:'#344f48',leaf:'#315c57',water:'#46758c',stone:'#7a8997',roof:['#a55f57','#3d7095','#967540','#537a6d']}
};
export function palette(s:Scene3D,c:Config){return {...schemes[c.colors.palette==='auto'?(s.lighting==='night'?'night':s.weather==='rain'||s.lighting==='overcast'?'disaster':'vibrant'):c.colors.palette],...c.colors.custom}}
export function random(seed:number){let a=seed>>>0;return()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296)}
