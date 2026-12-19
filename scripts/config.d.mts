import type {Story,Scene,Config,Mode} from '../src/types';
export function configFor(story?:Partial<Story>,scene?:Partial<Scene>):Config;
export function modeFor(story:Story,scene:Scene):Mode;
