import GUI from "lil-gui";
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

  const debug = new GUI();
  // const gltfLoader = new GLTFLoader();
  // const rgbeLoader = new RGBELoader();
  const scene = new THREE.Scene();

  const textureLoader = new THREE.TextureLoader();
  const diff = textureLoader.load(
    "/concrete_wall_008_1k/concrete_wall_008_diff_1k.png"
  );
  const arm = textureLoader.load(
    "/concrete_wall_008_1k/concrete_wall_008_arm_1k.png"
  );
  const disp = textureLoader.load(
    "/concrete_wall_008_1k/concrete_wall_008_disp_1k.png"
  );
  const nor = textureLoader.load(
    "/concrete_wall_008_1k/concrete_wall_008_nor_gl_1k.png"
  );

  diff.wrapS = THREE.RepeatWrapping;
  diff.wrapT = THREE.RepeatWrapping;
  diff.repeat.set(8, 8);

  arm.wrapS = THREE.RepeatWrapping;
  arm.wrapT = THREE.RepeatWrapping;
  arm.repeat.set(8, 8);

  disp.wrapS = THREE.RepeatWrapping;
  disp.wrapT = THREE.RepeatWrapping;
  disp.repeat.set(8, 8);

  nor.wrapS = THREE.RepeatWrapping;
  nor.wrapT = THREE.RepeatWrapping;
  nor.repeat.set(8, 8);

  diff.colorSpace = THREE.SRGBColorSpace;

  const camera = new THREE.PerspectiveCamera(
    75,
    sizes.width / sizes.height,
    0.1,
    100
  );
  camera.position.z = 2;
  scene.add(camera);

  // Geometry

  const pointLight = new THREE.PointLight("white", 5);
  pointLight.position.z = 1.5;
  scene.add(pointLight);

  debug.add(pointLight.position, "z").min(-5).max(5).step(0.001);
  debug.add(pointLight.position, "x").min(-5).max(5).step(0.001);
  debug.add(pointLight.position, "y").min(-5).max(5).step(0.001);

  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 64, 64),
    new THREE.MeshStandardMaterial({
      map: diff,
      aoMap: arm,
      roughnessMap: arm,
      metalnessMap: arm,
      displacementMap: disp,
      normalMap: nor,
      displacementBias: 0.06,
      displacementScale: 0.01,
    })
  );
  scene.add(mesh);

  debug.add(mesh.material, "displacementBias").min(-1).max(1).step(0.001);
  debug.add(mesh.material, "displacementScale").min(-1).max(1).step(0.001);

  const ambientLight = new THREE.AmbientLight("white", 0);
  scene.add(ambientLight);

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
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(1);
  // renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    mesh.rotation.x += (mousePosition.x - mesh.rotation.x) * 0.05;
    mesh.rotation.y += (mousePosition.y - mesh.rotation.y) * 0.05;

    // Render
    renderer.render(scene, camera);

    // Call tick again on the next frame
    window.requestAnimationFrame(tick);
  };

  tick();
}
