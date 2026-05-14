import * as THREE from 'three';

import { STLLoader } from 'three/addons/loaders/STLLoader.js';

import {
  scene,
  camera
} from './scene.js';

let currentMesh = null;

export function loadSTL(
  file,
  onComplete
) {

  const loader = new STLLoader();

  const reader = new FileReader();

  reader.onload = function(event) {

    try {

      const geometry =
        loader.parse(event.target.result);

      geometry.computeVertexNormals();

      geometry.computeBoundingBox();

      geometry.center();

      const material =
        new THREE.MeshStandardMaterial({

          color: 0x00bcd4,

          metalness: 0.2,

          roughness: 0.5
        });

      if (currentMesh) {

        currentMesh.geometry.dispose();

        currentMesh.material.dispose();

        scene.remove(currentMesh);
      }

      currentMesh =
        new THREE.Mesh(
          geometry,
          material
        );

      currentMesh.castShadow = true;

      currentMesh.receiveShadow = true;

      scene.add(currentMesh);

      const box =
        geometry.boundingBox;

      const size =
        new THREE.Vector3();

      box.getSize(size);

      const maxDim =
        Math.max(
          size.x,
          size.y,
          size.z
        );

      camera.position.set(
        maxDim * 1.5,
        maxDim,
        maxDim * 1.5
      );

      const triangleCount =
        geometry.attributes.position.count / 3;

      onComplete({

        width: size.x.toFixed(2),

        height: size.y.toFixed(2),

        depth: size.z.toFixed(2),

        triangles:
          Math.round(triangleCount)
      });

    } catch (error) {

      alert('Invalid STL file');

      console.error(error);
    }
  };

  reader.readAsArrayBuffer(file);
}