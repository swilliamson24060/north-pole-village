import {authoredWreath,authoredGift,authoredWalkway,authoredConveyor} from './authored-props.js?v=dispatch1';
import {createCinematicFireplace} from './cinematic-fireplace.js';

export function craftedDetails(root,random){
 let giftIndex=0;
 return {
  wreath(x,y,z,r,parent=root){return authoredWreath(parent,x,y,z,r)},
  gift(x,y,z,size=.5,parent=root,variant){return authoredGift(parent,x,y,z,size,variant??giftIndex++)},
  fireplace(){return createCinematicFireplace(root)},
  conveyor(){return authoredConveyor(root)}
 };
}
export function createWalkway(scene,x,z,random){return authoredWalkway(scene,x,z)}
