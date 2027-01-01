/* Figur: geprüfte, persistierbare Piratenoptik sowie Three.js-Modell-Zubehör. */
(function(root){'use strict';
const OPTIONS={body:['male','female'],beard:['none','stubble','short','full','moustache'],tattoo:['none','anchor','tribal','sleeve'],eyepatch:['none','left','right'],hat:['none','tricorn','bandana','captain','straw'],cap:['none','sailor','red','blue'],top:['shirt','vest','coat','tunic'],trousers:['breeches','pants','striped'],boots:['boots','high','sandals'],hair:['short','long','ponytail','bald']};
const PALETTE=['#d9503a','#1f8f9c','#dba02a','#7a5bb0','#f2e6cf','#273d52','#6b3928','#45734c','#ece4d0','#17191c','#c86f36','#7f2634'];
const DEFAULT=Object.freeze({body:'male',beard:'short',tattoo:'none',eyepatch:'none',hat:'tricorn',cap:'none',top:'vest',trousers:'breeches',boots:'boots',hair:'short',skin:'#d1956a',hairColor:'#4a2a1a',topColor:'#d9503a',trouserColor:'#3d4a63',bootColor:'#4a2a1a',coatColor:'#7a4a2c'});
function validate(input){const src=input&&typeof input==='object'?input:{};const out={};for(const k of Object.keys(OPTIONS))out[k]=OPTIONS[k].includes(src[k])?src[k]:DEFAULT[k];for(const k of ['skin','hairColor','topColor','trouserColor','bootColor','coatColor'])out[k]=PALETTE.includes(src[k])?src[k]:DEFAULT[k];return out}
function load(storage){try{return validate(JSON.parse(storage.getItem('salzwind-figur')||'{}'))}catch(_){return validate({})}}
function save(storage,data){const clean=validate(data);try{storage.setItem('salzwind-figur',JSON.stringify(clean));return true}catch(_){return false}}
function fromSave(data){return validate(data)}
function primitive(T,g,type,color,x,y,z,sx,sy,sz){let geo=type==='sphere'?new T.SphereGeometry(1,12,9):type==='cyl'?new T.CylinderGeometry(.8,1,1,12):new T.BoxGeometry(1,1,1);let mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.85}));mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);return mesh}
function build(T,scene,data){const a=validate(data),g=new T.Group(),skin=a.skin;const shirt=primitive(T,g,'box',a.topColor,0,1.39,0,a.body==='female'?.53:.59,.68,.34);if(a.body==='female'){shirt.scale.x=.48;shirt.scale.y=.58}
 const chest=primitive(T,g,'sphere',skin,0,1.9,.02,.255,.29,.24);primitive(T,g,'box',a.trouserColor,0,.72,0,.46,.64,.3);for(const x of[-.14,.14]){primitive(T,g,'cyl',a.trouserColor,x,.22,0,.14,.43,.15);primitive(T,g,'box',a.bootColor,x,-.12,.075,.19,.13,.34)}
 for(const x of[-.39,.39])primitive(T,g,'cyl',skin,x,1.35,0,.1,.43,.11);
 primitive(T,g,'sphere',skin,0,2.13,.015,.22,.28,.21);primitive(T,g,'sphere',a.hairColor,0,2.34,-.01,.23,.13,.23);
 if(a.hair==='long'||a.hair==='ponytail')primitive(T,g,'sphere',a.hairColor,0,2.04,-.13,.24,.38,.12);
 if(a.beard!=='none'){primitive(T,g,'sphere',a.hairColor,0,1.98,.16,.17,a.beard==='full'?.19:.09,.1);if(a.beard==='moustache')primitive(T,g,'sphere',a.hairColor,0,2.06,.2,.18,.055,.05)}
 if(a.eyepatch!=='none')primitive(T,g,'box','#17191c',a.eyepatch==='left'?.09:-.09,2.16,.21,.12,.075,.035);
 if(a.hat!=='none'||a.cap!=='none'){const c=a.hat!=='none'?(a.hat==='bandana'?'#9a2e28':'#302a29'):a.cap==='red'?'#a3342c':a.cap==='blue'?'#284d69':'#e8dfc8';primitive(T,g,'cyl',c,0,2.42,0,.27,.12,.23);primitive(T,g,'box',c,0,2.36,.06,.4,.035,.34)}
 if(a.top==='vest'||a.top==='coat')primitive(T,g,'box',a.coatColor,0,1.39,.179,.12,.62,.04);
 if(a.tattoo!=='none')primitive(T,g,'box','#26352f',-.2,1.53,.176,.09,.19,.018);
 if(a.top==='coat')for(const x of[-1,1])primitive(T,g,'box',a.coatColor,x*.31,1.36,0,.08,.64,.1);
 g.userData.appearance=a;scene.add(g);g.visible=false;return{g,l:null,r:null,arm:null,arm2:null,lean:0,custom:true}}
function update(existing,T,scene,data){let n=build(T,scene,data);n.g.visible=existing?.g?.visible??false;if(existing?.g){n.g.position.copy(existing.g.position);n.g.rotation.copy(existing.g.rotation);for(const k of ['l','r','arm','arm2']){const limb=existing[k];if(limb){existing.g.remove(limb);limb.material?.color?.set(k==='l'||k==='r'?n.userData.appearance.trouserColor:n.userData.appearance.skin);n.g.add(limb);n[k]=limb}}scene.remove(existing.g)}return n}
const api={OPTIONS,PALETTE,DEFAULT,validate,load,save,fromSave,build,update};root.Figur=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
