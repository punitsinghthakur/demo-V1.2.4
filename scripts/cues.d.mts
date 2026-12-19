import type {Scene,Action,ActionCue} from '../src/types';
export const actions: Action[];
export function cueFor(s:Scene,action:Action):ActionCue|undefined;
export function cueProgress(s:Scene,action:Action,t:number,fallback?:number):number;
export function cueTime(s:Scene,action:Action,t:number):number;
export function activeLine(s:Scene,t:number):string;
