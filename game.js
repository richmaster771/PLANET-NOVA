import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030614);
scene.fog = new THREE.FogExp2(0x030614, 0.012);
const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, 0.1, 1000);
camera.position.set(0, 2.2, 15);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7)); renderer.setSize(innerWidth, innerHeight); renderer.outputColorSpace=THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0x7895c9, 1.4));
const sun = new THREE.DirectionalLight(0xffffff, 2.6); sun.position.set(-8,5,10); scene.add(sun);

// Star field
const starGeo = new THREE.BufferGeometry(); const starPositions=[];
for(let i=0;i<900;i++){starPositions.push((Math.random()-.5)*180,(Math.random()-.5)*110,(Math.random()-.5)*150-35)}
starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));
const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xc8e3ff,size:.18}));scene.add(stars);

// Earth-like planet
const earth=new THREE.Mesh(new THREE.SphereGeometry(4.2,48,40),new THREE.MeshStandardMaterial({color:0x1767b5,roughness:.88,metalness:.05,emissive:0x06152c}));
earth.position.set(0,-5.2,-5);scene.add(earth);
const cloud=new THREE.Mesh(new THREE.SphereGeometry(4.27,40,32),new THREE.MeshBasicMaterial({color:0x9bdfff,transparent:true,opacity:.12,wireframe:true}));cloud.position.copy(earth.position);scene.add(cloud);
const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(4.45,40,32),new THREE.MeshBasicMaterial({color:0x238bff,transparent:true,opacity:.10,side:THREE.BackSide}));atmosphere.position.copy(earth.position);scene.add(atmosphere);

// Escape ship
const ship=new THREE.Group();
const body=new THREE.Mesh(new THREE.ConeGeometry(.48,1.7,8),new THREE.MeshStandardMaterial({color:0xdce9f5,metalness:.65,roughness:.28}));body.rotation.x=Math.PI/2;ship.add(body);
const windowMesh=new THREE.Mesh(new THREE.SphereGeometry(.22,16,12),new THREE.MeshBasicMaterial({color:0x38cfff}));windowMesh.position.set(0,.18,.18);ship.add(windowMesh);
ship.position.set(0,-.2,3);scene.add(ship);
const flame=new THREE.Mesh(new THREE.ConeGeometry(.2,.8,10),new THREE.MeshBasicMaterial({color:0xff8b35}));flame.rotation.x=-Math.PI/2;flame.position.z=.95;ship.add(flame);

const meteors=[];const meteorMat=new THREE.MeshStandardMaterial({color:0x9b7764,roughness:1});
function spawnMeteor(){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.35+Math.random()*.45,1),meteorMat);m.position.set((Math.random()-.5)*12,4+Math.random()*8,-2-Math.random()*9);m.userData.velocity=new THREE.Vector3((Math.random()-.5)*.025,-.045-Math.random()*.035,.015);scene.add(m);meteors.push(m)}
for(let i=0;i<11;i++)spawnMeteor();
let launched=false, lookX=0, lookY=0, lastX=0,lastY=0, dragging=false;
const launch=document.querySelector('#launch'), hud=document.querySelector('#hud'), message=document.querySelector('#message'), status=document.querySelector('#status');
launch.addEventListener('click',()=>{launched=true;hud.style.display='none';status.textContent='MISSION: ESCAPE IN PROGRESS'});
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return;lookX+=(e.clientX-lastX)*.003;lookY+=(e.clientY-lastY)*.002;lookY=Math.max(-.5,Math.min(.5,lookY));lastX=e.clientX;lastY=e.clientY});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
let t=0;
function animate(){requestAnimationFrame(animate);t+=.01;earth.rotation.y+=.0015;cloud.rotation.y-=.001;stars.rotation.y+=.00008;
 for(let i=meteors.length-1;i>=0;i--){const m=meteors[i];m.position.add(m.userData.velocity);m.rotation.x+=.01;m.rotation.y+=.015;if(m.position.y< -11){scene.remove(m);meteors.splice(i,1);spawnMeteor()}}
 if(launched){ship.position.y+=.012;ship.position.x=Math.sin(t*.7)*.45;flame.scale.y=.7+Math.random()*.6;camera.position.z-=.002;status.textContent='MISSION: ESCAPING EARTH · '+Math.floor(t*10)+'%';}
 camera.position.x+=(lookX*2-camera.position.x)*.04;camera.position.y+=(2.2+lookY*2-camera.position.y)*.04;camera.lookAt(0,-1.7,-4);
 renderer.render(scene,camera);}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
document.querySelector('#loading').classList.add('hide');
