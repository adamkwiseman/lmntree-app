/* Fixed lesson game directions. Only the two recorded sports have spoken briefings. */
window.LmnMatchGuide=(()=>{
 const controls={'hoops':'Use the arrow keys to move, F to shoot, D to steal, and A to pass.',
  'orbit-cup':'Use the arrow keys to move, F to intercept, A to pass, and Space to shoot.',
  'rio-run':'Steer with the left and right arrows or drag on the road. Down brakes and Space jumps.',
  'northline-relay':'Use the arrow keys to steer. Space eases off and X increases throttle. P pauses.',
  'starlight':'Use left and right to move, Space to jump, Up to climb vines, and Down to descend.',
  'mech-dance-off':'Type or tap the matching key when it lights up green. Complete the dance moves.',
  'galaxy-guardians':'Drag your ship to rescue astronauts. Dodge the rocks.',
  'bubble-tea-boulevard':'Pick one ingredient from each row to match the order. Tap Serve for each drink.',
  'lantern-lane':'Tap the tiles to turn them. Connect the path to light the lanterns and guide the fox home.'};
 const folder='/show-what-you-know/unit-2/lesson-1/orbit-cup/';
 const briefing={
  'northline-relay':['First stop, Vancouver. Fly your seaplane through the gates, then glide down onto the water.','Next stop, Banff. Follow the mountain track. Slow down for the turns.','Last stop, Iqaluit. Guide your sled team along the marked trail to the finish.'],
  'orbit-cup':['Pick your player. Pass to your teammate, then shoot at the far goal.','Two defenders are on the field. Pass to your teammate to get around them. Then shoot.','Get close to the ball and stop sprinting. Press F or tap Intercept to win it back. Then hold and release Space, or tap Shoot.']
 };
 const gameTime=folder+'tutorial/audio/GAME-TIME-JACKSON.mp3';
 function cue(id,n){
  if(!Object.hasOwn(briefing,id)||![1,2,3].includes(n))return {audio:gameTime,text:'Game time! Let’s play!'};
  const orbit=id==='orbit-cup';
  const name='LEG-0'+n+(orbit&&n===3?'-JACKSON':'')+'.mp3';
  return {audio:folder+(orbit?'orbit-audio/':'audio/')+name,text:briefing[id][n-1]};
 }
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 8h4l5-4v16l-5-4H3zM16 9q3 3 0 6M19 5q7 7 0 14"/></svg>';
 const globe='<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 9h18M3 15h18"/></svg>';
 return Object.freeze({controls:Object.freeze(controls),cue,icon,globe});
})();
