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

  // const gltfLoader = new GLTFLoader();
  // const rgbeLoader = new RGBELoader();
  const scene = new THREE.Scene();
  // let mosquito;
  // gltfLoader.load("/MosquitoInAmber.glb", (model) => {
  //   mosquito = model.scene;
  //   scene.add(model.scene);
  // });

  // rgbeLoader.load("/warm_restaurant_night_1k.hdr", (texture) => {
  //   texture.mapping = THREE.EquirectangularReflectionMapping;

  //   scene.environment = texture;
  //   scene.environmentIntensity = 0.1;
  // });

  const camera = new THREE.PerspectiveCamera(
    75,
    sizes.width / sizes.height,
    0.1,
    100
  );
  camera.position.z = 3;
  scene.add(camera);

  // Geometry

  const mesh = new THREE.Mesh(
    // new THREE.TorusGeometry(0.8, 0.7, 64, 64),
    new THREE.SphereGeometry(3, 32, 32),
    new THREE.MeshBasicMaterial({
      color: "#f3dcb8",
      wireframe: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    })
    // new THREE.TorusKnotGeometry(1, 0.4, 256, 64),
    // new THREE.MeshPhysicalMaterial({
    //   color: "white",
    //   metalness: 0,
    //   roughness: 0,
    //   transmission: 1,
    //   transparent: true,
    //   opacity: 1,
    //   ior: 1.45,
    //   thickness: 1,
    //   specularIntensity: 1,
    //   reflectivity: 0.5,
    //   clearcoat: 1,
    //   clearcoatRoughness: 0,
    // })
  );
  scene.add(mesh);

  // const directionalLight = new THREE.PointLight("white", 1);
  // directionalLight.position.z = 4;
  // scene.add(directionalLight);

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
