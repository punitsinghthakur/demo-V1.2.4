import type {Story,StoryIntro,Scene3D} from '../src/types';
export const introStyles: string[];
export function introFor(story:Story):StoryIntro|null;
export function introFrames(story:Story,fps:number):number;
export function introScene(story:Story):Scene3D|null;
