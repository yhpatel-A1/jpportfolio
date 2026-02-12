// Smooth scroll to section
window.scrollToSection = function(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
};

// --- 3D Setup with Three.js ---
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";

// Track mouse position
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
  /*
  mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  mouseY = (event.clientY / window.innerHeight) * 2 - 1;
  */
  mouseX = 0 ; mouseY = 0;
});

// Scene and Camera
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

camera.position.setZ(5);

/* Create 3D Torus Knot
const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const material = new THREE.MeshStandardMaterial({
  color: 0x0077ff,
  wireframe: true
});
const torus = new THREE.Mesh(geometry, material);
scene.add(torus);
*/

// Create wireframe "energy core"
const coreGeometry = new THREE.IcosahedronGeometry(1.5, 0); // icosahedron for geometric feel
const coreMaterial = new THREE.MeshBasicMaterial({
  color: 0x00ffff,
  wireframe: true,
  opacity: 0.6,
  transparent: true
});
const core = new THREE.Mesh(coreGeometry, coreMaterial);
scene.add(core);

// Add small orbiting points (like electrons or energy nodes)
const points = [];
for(let i=0; i<50; i++){
  const sphereGeo = new THREE.SphereGeometry(0.05,8,8);
  const sphereMat = new THREE.MeshBasicMaterial({ color: 0x0077ff });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  sphere.position.set(
    (Math.random()-0.5)*4,
    (Math.random()-0.5)*4,
    (Math.random()-0.5)*4
  );
  scene.add(sphere);
  points.push(sphere);
}

// Lights
const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(5,5,5);
scene.add(pointLight);

const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);

// Animate function update
function animate() {
  requestAnimationFrame(animate);

  // Rotate core
  core.rotation.x += 0.002;
  core.rotation.y += 0.002;
    
  // Move core slightly with mouse
  core.position.x = mouseX * 1.5;
  core.position.y = -mouseY * 1.5;

  // Rotate orbiting points
  points.forEach((p, idx) => {
    p.rotation.x += 0.01*(idx%3+1)*0.1;
    p.rotation.y += 0.01*(idx%2+1)*0.1;
  });

  renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animate sections on scroll
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.3
});

sections.forEach(section => observer.observe(section));
