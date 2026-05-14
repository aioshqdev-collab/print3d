import * as THREE from 'three';

export let scene;
export let camera;
export let renderer;

export function initScene(container) {

  scene = new THREE.Scene();

  scene.background =
    new THREE.Color(0x0f1115);

  camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth /
    container.clientHeight,
    0.1,
    5000
  );

  camera.position.set(0, 120, 220);

  renderer = new THREE.WebGLRenderer({
    antialias: true
  });

  renderer.setPixelRatio(
    window.devicePixelRatio
  );

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.shadowMap.enabled = true;

  container.appendChild(renderer.domElement);

  window.addEventListener('resize', () => {

    camera.aspect =
      container.clientWidth /
      container.clientHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );
  });
}

export function addHelpers() {

  const grid =
    new THREE.GridHelper(500, 50);

  scene.add(grid);

  const axes =
    new THREE.AxesHelper(50);

  scene.add(axes);
}