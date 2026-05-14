/* =========================================
   PRINT#3D MODEL UTILITIES
   model.js
========================================= */


/* =========================================
   MODEL STATE
========================================= */

const ModelUtils = {

  currentGeometry: null,

  currentMesh: null,

  stats: {

    width: 0,

    height: 0,

    depth: 0,

    volume: 0,

    surfaceArea: 0,

    triangles: 0,

    vertices: 0,

    estimatedWeight: 0,

    estimatedPrintTime: 0
  }
};


/* =========================================
   CALCULATE MODEL DIMENSIONS
========================================= */

function calculateDimensions(
  geometry
) {

  geometry.computeBoundingBox();

  const boundingBox =
    geometry.boundingBox;

  const width =
    boundingBox.max.x -
    boundingBox.min.x;

  const height =
    boundingBox.max.y -
    boundingBox.min.y;

  const depth =
    boundingBox.max.z -
    boundingBox.min.z;

  ModelUtils.stats.width =
    width;

  ModelUtils.stats.height =
    height;

  ModelUtils.stats.depth =
    depth;

  return {

    width:
      width.toFixed(2),

    height:
      height.toFixed(2),

    depth:
      depth.toFixed(2)
  };
}


/* =========================================
   TRIANGLE COUNT
========================================= */

function calculateTriangleCount(
  geometry
) {

  const triangles =

    geometry.attributes.position
      .count / 3;

  ModelUtils.stats.triangles =
    triangles;

  return Math.floor(triangles);
}


/* =========================================
   VERTEX COUNT
========================================= */

function calculateVertexCount(
  geometry
) {

  const vertices =

    geometry.attributes.position
      .count;

  ModelUtils.stats.vertices =
    vertices;

  return vertices;
}


/* =========================================
   SURFACE AREA
========================================= */

function calculateSurfaceArea(
  geometry
) {

  let area = 0;

  const position =
    geometry.attributes.position;

  const vectorA =
    new THREE.Vector3();

  const vectorB =
    new THREE.Vector3();

  const vectorC =
    new THREE.Vector3();

  for (

    let i = 0;

    i < position.count;

    i += 3

  ) {

    vectorA.fromBufferAttribute(
      position,
      i
    );

    vectorB.fromBufferAttribute(
      position,
      i + 1
    );

    vectorC.fromBufferAttribute(
      position,
      i + 2
    );

    area += triangleArea(

      vectorA,

      vectorB,

      vectorC
    );
  }

  ModelUtils.stats.surfaceArea =
    area;

  return area.toFixed(2);
}


/* =========================================
   TRIANGLE AREA
========================================= */

function triangleArea(

  a,

  b,

  c

) {

  const ab =
    new THREE.Vector3()
      .subVectors(b, a);

  const ac =
    new THREE.Vector3()
      .subVectors(c, a);

  const cross =
    new THREE.Vector3()
      .crossVectors(ab, ac);

  return cross.length() / 2;
}


/* =========================================
   VOLUME ESTIMATION
========================================= */

function calculateVolume(
  geometry
) {

  geometry.computeBoundingBox();

  const box =
    geometry.boundingBox;

  const width =
    box.max.x - box.min.x;

  const height =
    box.max.y - box.min.y;

  const depth =
    box.max.z - box.min.z;

  const volume =
    width * height * depth;

  ModelUtils.stats.volume =
    volume;

  return volume.toFixed(2);
}


/* =========================================
   ESTIMATED WEIGHT
========================================= */

function estimateWeight(

  volume,

  density = 1.24,

  infill = 20

) {

  /*

    PLA Density:
    ~1.24 g/cm³

  */

  const adjustedVolume =

    volume * (infill / 100);

  const weight =

    adjustedVolume * density;

  ModelUtils.stats.estimatedWeight =
    weight;

  return weight.toFixed(2);
}


/* =========================================
   ESTIMATE PRINT TIME
========================================= */

function estimatePrintTime({

  volume,

  layerHeight = 0.2,

  printSpeed = 60

}) {

  /*

    Simple estimation formula

  */

  const estimatedMinutes =

    volume /

    (printSpeed * layerHeight) *

    0.8;

  const hours =
    estimatedMinutes / 60;

  ModelUtils.stats
    .estimatedPrintTime = hours;

  return formatPrintTime(hours);
}


/* =========================================
   FORMAT PRINT TIME
========================================= */

function formatPrintTime(hours) {

  const wholeHours =
    Math.floor(hours);

  const minutes =
    Math.floor(

      (hours - wholeHours) * 60
    );

  return `
    ${wholeHours}h
    ${minutes}m
  `;
}


/* =========================================
   CENTER MODEL
========================================= */

function centerModel(mesh) {

  const box =
    new THREE.Box3()
      .setFromObject(mesh);

  const center =
    box.getCenter(
      new THREE.Vector3()
    );

  mesh.position.sub(center);

  const size =
    box.getSize(
      new THREE.Vector3()
    );

  mesh.position.y =
    size.y / 2;
}


/* =========================================
   SCALE MODEL
========================================= */

function scaleModel(

  mesh,

  targetSize = 100

) {

  const box =
    new THREE.Box3()
      .setFromObject(mesh);

  const size =
    box.getSize(
      new THREE.Vector3()
    );

  const maxDimension =
    Math.max(

      size.x,

      size.y,

      size.z
    );

  const scale =
    targetSize /
    maxDimension;

  mesh.scale.set(

    scale,

    scale,

    scale
  );

  return scale;
}


/* =========================================
   FIT CAMERA
========================================= */

function fitCameraToModel({

  camera,

  controls,

  mesh,

  offset = 1.5

}) {

  const box =
    new THREE.Box3()
      .setFromObject(mesh);

  const size =
    box.getSize(
      new THREE.Vector3()
    );

  const center =
    box.getCenter(
      new THREE.Vector3()
    );

  const maxDim =
    Math.max(

      size.x,

      size.y,

      size.z
    );

  const fov =
    camera.fov *
    (Math.PI / 180);

  let distance =
    Math.abs(

      maxDim /

      Math.sin(fov / 2)
    );

  distance *= offset;

  camera.position.set(

    distance,

    distance * 0.6,

    distance
  );

  camera.lookAt(center);

  if (controls) {

    controls.target.copy(center);

    controls.update();
  }
}


/* =========================================
   MODEL VALIDATION
========================================= */

function validateSTLGeometry(
  geometry
) {

  if (!geometry) {

    return {

      valid: false,

      message:
        "Invalid geometry"
    };
  }

  const position =
    geometry.attributes.position;

  if (!position) {

    return {

      valid: false,

      message:
        "Missing vertex positions"
    };
  }

  const triangleCount =

    position.count / 3;

  if (triangleCount <= 0) {

    return {

      valid: false,

      message:
        "No triangles found"
    };
  }

  if (triangleCount > 3000000) {

    return {

      valid: false,

      message:
        "Model too large"
    };
  }

  return {

    valid: true,

    message:
      "Valid STL"
  };
}


/* =========================================
   CREATE MATERIAL
========================================= */

function createModelMaterial({

  color = 0x4f8cff,

  wireframe = false,

  transparent = false,

  opacity = 1

} = {}) {

  return new THREE.MeshStandardMaterial({

    color,

    wireframe,

    transparent,

    opacity,

    metalness: 0.15,

    roughness: 0.45
  });
}


/* =========================================
   EXPORT MODEL STATS
========================================= */

function exportModelStats() {

  return {

    ...ModelUtils.stats
  };
}


/* =========================================
   RESET MODEL STATE
========================================= */

function resetModelState() {

  ModelUtils.currentGeometry =
    null;

  ModelUtils.currentMesh =
    null;

  ModelUtils.stats = {

    width: 0,

    height: 0,

    depth: 0,

    volume: 0,

    surfaceArea: 0,

    triangles: 0,

    vertices: 0,

    estimatedWeight: 0,

    estimatedPrintTime: 0
  };
}


/* =========================================
   GLOBAL EXPORTS
========================================= */

window.ModelUtils =
  ModelUtils;

window.calculateDimensions =
  calculateDimensions;

window.calculateTriangleCount =
  calculateTriangleCount;

window.calculateVertexCount =
  calculateVertexCount;

window.calculateSurfaceArea =
  calculateSurfaceArea;

window.calculateVolume =
  calculateVolume;

window.estimateWeight =
  estimateWeight;

window.estimatePrintTime =
  estimatePrintTime;

window.centerModel =
  centerModel;

window.scaleModel =
  scaleModel;

window.fitCameraToModel =
  fitCameraToModel;

window.validateSTLGeometry =
  validateSTLGeometry;

window.createModelMaterial =
  createModelMaterial;

window.exportModelStats =
  exportModelStats;

window.resetModelState =
  resetModelState;