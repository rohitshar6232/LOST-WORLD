import * as THREE from 'three';
import './style.css';

const app = document.querySelector('#app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bbd9b);
scene.fog = new THREE.Fog(0x9bbd9b, 45, 180);

const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 400);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
app.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xd9edff, 0x34452a, 2.0));
const sun = new THREE.DirectionalLight(0xffefcf, 2.3);
sun.position.set(-35, 65, 25);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -90; sun.shadow.camera.right = 90;
sun.shadow.camera.top = 90; sun.shadow.camera.bottom = -90;
scene.add(sun);

const groundMat = new THREE.MeshStandardMaterial({ color: 0x426b35, roughness: 1 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const riverMat = new THREE.MeshStandardMaterial({ color: 0x368f9b, roughness: 0.24, metalness: 0.12, transparent: true, opacity: 0.88 });
const river = new THREE.Mesh(new THREE.PlaneGeometry(18, 190), riverMat);
river.rotation.x = -Math.PI / 2;
river.position.set(13, 0.12, -10);
scene.add(river);

const rockMat = new THREE.MeshStandardMaterial({ color: 0x686b57, roughness: 1 });
function rock(x, z, sx, sy, sz) {
  const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), rockMat);
  mesh.position.set(x, sy * 0.55, z); mesh.scale.set(sx, sy, sz);
  mesh.rotation.set(Math.random(), Math.random(), Math.random());
  mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
}
for (let i = 0; i < 65; i++) {
  const x = (Math.random() - 0.5) * 170;
  const z = (Math.random() - 0.5) * 190;
  if (Math.abs(x - 13) < 12) continue;
  rock(x, z, 1 + Math.random() * 2.5, 0.7 + Math.random() * 1.8, 1 + Math.random() * 2.5);
}

const trunkMat = new THREE.MeshStandardMaterial({ color: 0x54351f, roughness: 1 });
const leafMats = [0x1d542e, 0x2c7137, 0x397d3b].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 1 }));
function tree(x, z, scale = 1) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.48, 5.5, 7), trunkMat);
  trunk.position.y = 2.75; trunk.castShadow = true; group.add(trunk);
  for (let i = 0; i < 5; i++) {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.8 + Math.random() * 0.8, 8, 7), leafMats[i % 3]);
    crown.position.set((Math.random() - .5) * 2, 5 + Math.random() * 2.3, (Math.random() - .5) * 2);
    crown.scale.set(1.2, 0.85, 1.1); crown.castShadow = true; group.add(crown);
  }
  group.position.set(x, 0, z); group.scale.setScalar(scale); scene.add(group);
}
for (let i = 0; i < 125; i++) {
  const x = (Math.random() - .5) * 210;
  const z = (Math.random() - .5) * 220;
  if (Math.abs(x - 13) < 17) continue;
  tree(x, z, 0.7 + Math.random() * 0.8);
}

// Distant jungle hills
for (let i = 0; i < 16; i++) {
  const hill = new THREE.Mesh(new THREE.ConeGeometry(13 + Math.random() * 12, 22 + Math.random() * 24, 7), new THREE.MeshStandardMaterial({ color: 0x355b38, roughness: 1 }));
  const a = i / 16 * Math.PI * 2;
  hill.position.set(Math.cos(a) * 105, 7, Math.sin(a) * 105);
  hill.castShadow = true; scene.add(hill);
}

// Waterfall at the far end of the river
const fall = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), new THREE.MeshStandardMaterial({ color: 0x9de7e9, transparent: true, opacity: .72, roughness: .15 }));
fall.position.set(13, 6, -100); scene.add(fall);

const player = new THREE.Group();
const skin = new THREE.MeshStandardMaterial({ color: 0xb8784f, roughness: .8 });
const shirt = new THREE.MeshStandardMaterial({ color: 0x315c45, roughness: .9 });
const pants = new THREE.MeshStandardMaterial({ color: 0x343b32, roughness: 1 });
const dark = new THREE.MeshStandardMaterial({ color: 0x211d18, roughness: 1 });
function capsule(radius, length, material, x, y, z) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 4, 8), material);
  m.position.set(x, y, z); m.castShadow = true; player.add(m); return m;
}
capsule(.34, .75, shirt, 0, 1.45, 0);
capsule(.25, .22, skin, 0, 2.15, 0);
capsule(.12, .6, shirt, -.48, 1.45, 0);
capsule(.12, .6, shirt, .48, 1.45, 0);
const leftLeg = capsule(.15, .65, pants, -.19, .62, 0);
const rightLeg = capsule(.15, .65, pants, .19, .62, 0);
capsule(.13, .16, dark, -.19, .18, .08);
capsule(.13, .16, dark, .19, .18, .08);
const hair = new THREE.Mesh(new THREE.SphereGeometry(.26, 10, 8), dark);
hair.position.set(0, 2.34, 0); player.add(hair);
const backpack = new THREE.Mesh(new THREE.BoxGeometry(.48, .62, .2), new THREE.MeshStandardMaterial({ color: 0x72512c }));
backpack.position.set(0, 1.5, -.32); player.add(backpack);
player.position.set(0, 0, 28); scene.add(player);

const keys = {};
addEventListener('keydown', e => { keys[e.code] = true; });
addEventListener('keyup', e => { keys[e.code] = false; });
let yaw = 0, pitch = 0.22, joyX = 0, joyY = 0, running = false, jumping = false;
let verticalVelocity = 0, stamina = 100, power = 100, health = 100;
let pointerDown = false, lastX = 0, lastY = 0;
renderer.domElement.addEventListener('pointerdown', e => { pointerDown = true; lastX = e.clientX; lastY = e.clientY; });
addEventListener('pointerup', () => pointerDown = false);
addEventListener('pointermove', e => {
  if (!pointerDown || e.pointerType === 'touch') return;
  yaw -= (e.clientX - lastX) * .004;
  pitch = THREE.MathUtils.clamp(pitch + (e.clientY - lastY) * .003, -0.05, .7);
  lastX = e.clientX; lastY = e.clientY;
});

const joystick = document.querySelector('#joystick');
const stick = document.querySelector('#stick');
let joyPointer = null;
joystick.addEventListener('pointerdown', e => { joyPointer = e.pointerId; joystick.setPointerCapture(joyPointer); moveStick(e); });
joystick.addEventListener('pointermove', e => { if (e.pointerId === joyPointer) moveStick(e); });
function moveStick(e) {
  const r = joystick.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  const max = 38, len = Math.hypot(dx, dy), scale = len > max ? max / len : 1;
  joyX = dx * scale / max; joyY = dy * scale / max;
  stick.style.transform = `translate(${joyX * max}px, ${joyY * max}px)`;
}
function resetStick() { joyPointer = null; joyX = joyY = 0; stick.style.transform = 'translate(0,0)'; }
joystick.addEventListener('pointerup', resetStick);
joystick.addEventListener('pointercancel', resetStick);
document.querySelector('#jump').addEventListener('pointerdown', () => jumping = true);
document.querySelector('#jump').addEventListener('pointerup', () => jumping = false);
document.querySelector('#run').addEventListener('pointerdown', () => running = true);
document.querySelector('#run').addEventListener('pointerup', () => running = false);
document.querySelector('#run').addEventListener('pointercancel', () => running = false);

const clock = new THREE.Clock();
const cameraOffset = new THREE.Vector3();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), .04);
  const forwardInput = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0) - joyY;
  const sideInput = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + joyX;
  const moving = Math.hypot(forwardInput, sideInput) > .08;
  const isRunning = (keys.ShiftLeft || keys.ShiftRight || running) && moving && stamina > 1;
  const speed = isRunning ? 9.2 : 5.2;
  const moveX = sideInput * Math.cos(yaw) + forwardInput * Math.sin(yaw);
  const moveZ = -sideInput * Math.sin(yaw) + forwardInput * Math.cos(yaw);
  const mag = Math.max(1, Math.hypot(moveX, moveZ));
  if (moving) {
    player.position.x += moveX / mag * speed * dt;
    player.position.z += moveZ / mag * speed * dt;
    player.rotation.y = Math.atan2(moveX, moveZ);
    if (isRunning) { stamina = Math.max(0, stamina - 22 * dt); power = Math.max(20, power - 2 * dt); }
    else stamina = Math.min(100, stamina + 13 * dt);
    const swing = Math.sin(performance.now() * .012) * (isRunning ? .75 : .42);
    leftLeg.rotation.x = swing; rightLeg.rotation.x = -swing;
  } else {
    stamina = Math.min(100, stamina + 9 * dt);
    leftLeg.rotation.x *= .8; rightLeg.rotation.x *= .8;
  }
  if ((keys.Space || jumping) && player.position.y <= .01) verticalVelocity = 7.2;
  verticalVelocity -= 18 * dt;
  player.position.y = Math.max(0, player.position.y + verticalVelocity * dt);
  if (player.position.y === 0) verticalVelocity = 0;

  cameraOffset.set(Math.sin(yaw) * 8, 4.2 + pitch * 3, Math.cos(yaw) * 8);
  camera.position.copy(player.position).add(cameraOffset);
  const target = player.position.clone().add(new THREE.Vector3(0, 1.45, 0));
  camera.lookAt(target);
  document.querySelector('#stamina').textContent = Math.round(stamina);
  document.querySelector('#power').textContent = Math.round(power) + '%';
  document.querySelector('#health').textContent = health;
  renderer.render(scene, camera);
}
animate();
setTimeout(() => { const el = document.querySelector('#loading'); el.style.opacity = '0'; setTimeout(() => el.remove(), 650); }, 900);
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
