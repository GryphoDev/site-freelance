// import GUI from "lil-gui";
import * as THREE from "three";
// import { RGBELoader } from "three/examples/jsm/Addons.js";
// import { GLTFLoader } from "three/examples/jsm/Addons.js";

export default function initThreeJs(canvas) {
  const sizes = {
    width: window.innerWidth,
    height: window.innerHeight - 70,
  };

  const mousePosition = {
    x: 0,
    y: 0,
  };

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    75,
    sizes.width / sizes.height,
    0.1,
    100
  );
  camera.position.z = 1;
  scene.add(camera);

  // Geometry
  const count = 10000;
  const positionArray = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 1.5; // taille de la sphère
    const theta = Math.random() * 2 * Math.PI; // longitude
    const phi = Math.acos(2 * Math.random() - 1); // latitude

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    positionArray[i * 3] = x;
    positionArray[i * 3 + 1] = y;
    positionArray[i * 3 + 2] = z;
  }
  const bufferGeometry = new THREE.BufferGeometry();
  bufferGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positionArray, 3)
  );

  const points = new THREE.Points(
    bufferGeometry,
    new THREE.PointsMaterial({
      size: 0.001,
      color: "black",
    })
  );

  scene.add(points);

  window.addEventListener("mousemove", (e) => {
    mousePosition.y = (e.clientX / window.innerWidth - 0.5) * 1.8;
    mousePosition.x = (e.clientY / window.innerHeight - 0.5) * 1.8;
  });

  window.addEventListener("resize", () => {
    // Update sizes
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;

    // Update camera
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    // Update renderer
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(1);
  // renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    points.rotation.x += (mousePosition.x - points.rotation.x) * 0.05;
    points.rotation.y += (mousePosition.y - points.rotation.y) * 0.05;

    // Render
    renderer.render(scene, camera);

    // Call tick again on the next frame
    window.requestAnimationFrame(tick);
  };

  tick();
}
