import * as THREE from 'three';

import {
  initScene,
  scene,
  camera,
  renderer,
  addHelpers
}
from './scene.js';

import {
  setupControls,
  controls
}
from './controls.js';

import {
  loadSTL
}
from './loader.js';

import {
  updateDimensions,
  showLoading,
  hideLoading
}
from './ui.js';

/* =========================
   Global STL State
========================= */

window.uploadedSTLData = null;

window.modelDimensions = null;

window.stlUploadComplete = false;

/* =========================
   Scene Setup
========================= */

const container =
  document.getElementById(
    'viewer-container'
  );

initScene(container);

addHelpers();

setupControls(
  camera,
  renderer
);

setupLights();

/* =========================
   Lighting
========================= */

function setupLights() {

  const ambient =
    new THREE.AmbientLight(
      0xffffff,
      1.5
    );

  scene.add(ambient);

  const directional =
    new THREE.DirectionalLight(
      0xffffff,
      2
    );

  directional.position.set(
    100,
    100,
    100
  );

  scene.add(directional);

  const backLight =
    new THREE.DirectionalLight(
      0xffffff,
      1
    );

  backLight.position.set(
    -100,
    80,
    -100
  );

  scene.add(backLight);
}

/* =========================
   Animation Loop
========================= */

function animate() {

  requestAnimationFrame(
    animate
  );

  controls.update();

  renderer.render(
    scene,
    camera
  );
}

animate();

/* =========================
   STL Upload + Preview
========================= */
document
.getElementById('model')
.addEventListener(
  'change',
  async (event) => {

    const file =
      event.target.files[0];

    if (!file) return;

    /* =========================
       Validate File
    ========================= */

    if (
      !file.name
      .toLowerCase()
      .endsWith('.stl')
    ) {

      alert(
        'Please upload STL file'
      );

      return;
    }

    /* =========================
       Reset Global State
    ========================= */

    window.stlUploadComplete =
      false;

    window.uploadedSTLData =
      null;

    showLoading();

    try {

      /* =========================
         1. Preview STL
      ========================= */

      loadSTL(
        file,
        (dimensions) => {

          updateDimensions(
            dimensions
          );

          window.modelDimensions =
            dimensions;

          console.log(
            'Dimensions:',
            dimensions
          );
        }
      );

      /* =========================
         2. Upload STL To Backend
      ========================= */

      const formData =
        new FormData();

      formData.append(
        'stl',
        file
      );

      const response =
        await fetch(

          'http://localhost:5000/api/stl/upload',

          {

            method: 'POST',

            body: formData
          }
        );

      /* =========================
         Validate Response
      ========================= */

      if (!response.ok) {

        throw new Error(
          'Server upload failed'
        );
      }

      const data =
        await response.json();

      console.log(
        'STL Uploaded:',
        data
      );

      /* =========================
         3. Save STL Globally
      ========================= */

      /*
        IMPORTANT:
        Backend returns:

        {
          success: true,
          stl: {...}
        }

        NOT data.file
      */

      window.uploadedSTLData =
        data.stl;

      window.stlUploadComplete =
        true;

      console.log(
        'Global STL:',
        window.uploadedSTLData
      );

      console.log(
        'Upload Complete:',
        window.stlUploadComplete
      );

      /* =========================
         Success
      ========================= */

      hideLoading();

    } catch (error) {

      console.error(
        'Upload failed:',
        error
      );

      window.stlUploadComplete =
        false;

      window.uploadedSTLData =
        null;

      hideLoading();

      alert(
        'Failed to upload STL'
      );
    }
  }
);