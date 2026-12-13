import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const root=document.querySelector('#game');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x8798a4);
scene.fog=new THREE.Fog(0x8798a4,32,115);
const camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.1,220);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc9e2ff,0x463b30,2.0));
const sun=new THREE.DirectionalLight(0xffe0bd,3.1);sun.position.set(-25,38,18);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);

const mat=(color,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(220,220),mat(0x555b55));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
function box(w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
function road(x,z,w,d){const r=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(0x242a30));r.rotation.x=-Math.PI/2;r.position.set(x,.015,z);scene.add(r)}
road(0,0,13,180);road(0,0,180,10);
for(let i=-80;i<90;i+=8){box(.16,.025,.9,mat(0xd8c89a),0,.04,i);box(.9,.025,.16,mat(0xd8c89a),i,.04,0)}
// Sidewalks and city blocks
for(let side of [-1,1])for(let z=-70;z<=65;z+=18){
 const x=side*(12+Math.random()*3),w=7+Math.random()*5,d=9+Math.random()*5,h=8+Math.random()*19;
 const colors=[0x737b80,0x9b9387,0x596b73,0x77716a,0x8b9a9d];
 const b=box(w,h,d,mat(colors[Math.floor(Math.random()*colors.length)],.88),x,h/2,z);
 // window grid on road-facing facade
 const faceX=x-side*(w/2+.012);
 for(let yy=2;yy<h-1;yy+=2.3)for(let zz=z-d/2+1;zz<z+d/2-0.5;zz+=1.8){
  const win=box(.045,1.0,.85,mat(Math.random()>.15?0x344b5c:0xa9b7b5,.35),faceX,yy,zz);win.castShadow=false;
 }
 // rooftop details
 if(Math.random()>.4)box(w*.25,1.2,d*.25,mat(0x454b50),x,h+.6,z);
}
// Trees
function tree(x,z){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.27,2.4,7),mat(0x59402d));trunk.position.set(x,1.2,z);trunk.castShadow=true;scene.add(trunk);for(let j=0;j<3;j++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.35-j*.16,1),mat([0x34563d,0x3d6545,0x526c42][j]));crown.position.set(x+(Math.random()-.5)*.3,2.7+j*.55,z);crown.castShadow=true;scene.add(crown)}}
for(let z=-65;z<70;z+=11){tree(-8.5,z);tree(8.5,z+4)}
// Street props / wrecked cars
for(let i=0;i<7;i++){let x=(i%2?1:-1)*(5.8+Math.random()*1.1),z=-45+i*14;let car=box(2.0,.75,4.1,mat([0x263c4c,0x6e342a,0x8d8d82][i%3],.55),x,.55,z);box(1.65,.55,1.8,mat(0x26343d,.3),x,1.15,z-.25)}
// Player
const player=new THREE.Group();scene.add(player);player.position.set(0,0,26);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.9,4,8),mat(0x263b50));body.position.y=1.05;body.castShadow=true;player.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.27,12,10),mat(0xb68c6e));head.position.y=1.78;player.add(head);
const visor=new THREE.Mesh(new THREE.SphereGeometry(.2,12,8),new THREE.MeshStandardMaterial({color:0x182c3b,metalness:.5,roughness:.2}));visor.scale.set(1,.6,.45);visor.position.set(0,1.82,-.2);player.add(visor);
// Rocket at evacuation pad
const rocket=new THREE.Group();rocket.position.set(0,0,-30);scene.add(rocket);
const white=mat(0xd9e0e3,.35),red=mat(0xb84432,.45),metal=new THREE.MeshStandardMaterial({color:0x7b8992,metalness:.75,roughness:.3});
function rmesh(g,m,x,y,z){let o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;rocket.add(o);return o}
rmesh(new THREE.CylinderGeometry(.85,.95,7,20),white,0,4.2,0);
rmesh(new THREE.ConeGeometry(.85,2.3,20),red,0,8.85,0);
rmesh(new THREE.CylinderGeometry(.96,.75,.45,20),red,0,.85,0);
for(let a=0;a<3;a++){let ang=a*Math.PI*2/3;let fin=rmesh(new THREE.BoxGeometry(.16,2.2,1.35),red,Math.cos(ang)*.85,1.7,Math.sin(ang)*.85);fin.rotation.y=ang}
rmesh(new THREE.CylinderGeometry(.45,.55,.65,16),metal,0,.2,0);
const pad=new THREE.Mesh(new THREE.CylinderGeometry(5,5,.25,32),mat(0x444d55));pad.position.y=.12;pad.receiveShadow=true;scene.add(pad);pad.position.x=0;pad.position.z=-30;
const ring=new THREE.Mesh(new THREE.TorusGeometry(3.3,.08,8,48),new THREE.MeshBasicMaterial({color:0xff8b43}));ring.rotation.x=Math.PI/2;ring.position.set(0,.28,-30);scene.add(ring);
// Asteroids
const rocks=[];const rockMat=new THREE.MeshStandardMaterial({color:0x625348,roughness:1});
function spawnRock(){const geo=new THREE.IcosahedronGeometry(1.2+Math.random()*1.5,2);const p=geo.attributes.position;for(let i=0;i<p.count;i++){let k=.78+Math.random()*.42;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}geo.computeVertexNormals();let rock=new THREE.Mesh(geo,rockMat);rock.castShadow=true;rock.position.set((Math.random()-.5)*35,30+Math.random()*18,player.position.z-35-Math.random()*55);scene.add(rock);let glow=new THREE.PointLight(0xff672f,4,9);rock.add(glow);rocks.push({mesh:rock,vy:-(.13+Math.random()*.13),spin:(Math.random()-.5)*.04})}
for(let i=0;i<7;i++)spawnRock();
// Smoke / impact effects
const particles=[];
function burst(pos){for(let i=0;i<22;i++){let m=new THREE.Mesh(new THREE.SphereGeometry(.12+Math.random()*.2,6,5),new THREE.MeshBasicMaterial({color:[0xff6b28,0xffc15a,0x55514c][i%3],transparent:true}));m.position.copy(pos);scene.add(m);particles.push({m,v:new THREE.Vector3((Math.random()-.5)*.35,Math.random()*.35,(Math.random()-.5)*.35),life:1})}}
const keys={};let fuel=0,nearRocket=false,launched=false,run=false;
const held={};function bind(id,key){let el=document.getElementById(id);el.addEventListener('pointerdown',e=>{e.preventDefault();held[key]=true});['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,()=>held[key]=false))}
bind('forward','forward');bind('back','back');bind('left','left');bind('right','right');bind('run','run');
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' ')interact()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.getElementById('interact').addEventListener('click',interact);
function toast(t){let el=document.getElementById('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function interact(){if(launched)return;if(nearRocket){if(fuel<100){fuel=Math.min(100,fuel+25);document.getElementById('fuel-label').textContent=fuel+'%';document.getElementById('fuel-fill').style.width=fuel+'%';toast('FUEL TRANSFERRED  +25%');if(fuel===100)document.getElementById('objective').textContent='Fuel complete. Interact again to launch.'}else{launched=true;toast('ENGINE IGNITION — LIFTOFF!');document.getElementById('objective').textContent='Launch sequence initiated.'}}else toast('Move closer to the rocket to refuel.')}
function update(dt){let speed=(held.run||keys.shift?0.22:0.12);let f=(held.forward||keys.w||keys.arrowup?1:0)-(held.back||keys.s||keys.arrowdown?1:0);let s=(held.right||keys.d||keys.arrowright?1:0)-(held.left||keys.a||keys.arrowleft?1:0);player.position.z-=f*speed*dt*60;player.position.x+=s*speed*dt*60;player.position.x=THREE.MathUtils.clamp(player.position.x,-5.5,5.5);player.position.z=THREE.MathUtils.clamp(player.position.z,-42,34);player.rotation.y=Math.atan2(s,-f||.0001)*.3;
 nearRocket=player.position.distanceTo(new THREE.Vector3(0,0,-30))<7;
 document.getElementById('hint').textContent=nearRocket?(fuel<100?'Tap INTERACT to refuel':'Tap INTERACT to launch'):'Move toward the rocket';
 for(let r of rocks){r.mesh.position.y+=r.vy*dt*60;r.mesh.rotation.x+=r.spin;r.mesh.rotation.z+=r.spin*.7;if(r.mesh.position.y<.8){burst(r.mesh.position);r.mesh.position.set((Math.random()-.5)*34,34,player.position.z-35-Math.random()*45)}}
 for(let i=particles.length-1;i>=0;i--){let p=particles[i];p.m.position.add(p.v);p.life-=dt*1.3;p.m.scale.multiplyScalar(.99);p.m.material.opacity=Math.max(0,p.life);if(p.life<=0){scene.remove(p.m);particles.splice(i,1)}}
 if(launched){rocket.position.y=Math.min(80,rocket.position.y+dt*10);camera.position.y+=dt*3}
}
const camOffset=new THREE.Vector3(0,5.2,10);
function render(){let dt=Math.min(clock.getDelta(),.05);update(dt);let target=player.position.clone().add(new THREE.Vector3(0,1,0));let desired=player.position.clone().add(camOffset);camera.position.lerp(desired,.09);camera.lookAt(target.clone().add(new THREE.Vector3(0,1,-4)));renderer.render(scene,camera);requestAnimationFrame(render)}
const clock=new THREE.Clock();
let pct=0;const loader=setInterval(()=>{pct=Math.min(100,pct+5);document.getElementById('load-fill').style.width=pct+'%';document.getElementById('load-percent').textContent=pct+'%';if(pct===100){clearInterval(loader);setTimeout(()=>{document.getElementById('loading').style.opacity='0';setTimeout(()=>document.getElementById('loading').remove(),650)},250)}},70);
render();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
