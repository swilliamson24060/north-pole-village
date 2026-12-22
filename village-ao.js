// The renderer checks the submitted draw list and its ancestors for AO
// exclusions, so the normal pass never needs to mutate scene visibility.
export function streamlineAO(pass) {
 const scene=pass.scene;
 pass.overrideVisibility=pass.restoreVisibility=()=>{};
 const render=pass.render.bind(pass);
 pass.render=(...args)=>{
  const auto=scene.matrixWorldAutoUpdate;
  scene.matrixWorldAutoUpdate=false;
  scene.reuseVillageList=true;
  // RenderPass already populated the shadow map for this exact frame.
  const shadows=args[0].shadowMap, refresh=shadows.autoUpdate;
  shadows.autoUpdate=false;
  try{return render(...args)}
  finally{
   scene.reuseVillageList=false;
   shadows.autoUpdate=refresh;
   scene.matrixWorldAutoUpdate=auto;
  }
 };
}
