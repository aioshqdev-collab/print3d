import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export let controls;

export function setupControls(
  camera,
  renderer
) {

  controls = new OrbitControls(
    camera,
    renderer.domElement
  );

  controls.enableDamping = true;

  controls.dampingFactor = 0.05;

  controls.minDistance = 10;

  controls.maxDistance = 2000;

  controls.autoRotate = false;

  controls.update();
}