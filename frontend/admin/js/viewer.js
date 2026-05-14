/* =========================================
   PRINT#3D STL VIEWER
   viewer.js
========================================= */


/* =========================================
   GLOBAL STATE
========================================= */

let scene;
let camera;
let renderer;
let controls;
let loader;

let currentMesh = null;

let animationFrame = null;


/* =========================================
   DOM ELEMENTS
========================================= */

const viewerContainer =
  document.getElementById(
    "viewerContainer"
  );

const fileInput =
  document.getElementById(
    "stlInput"
  );

const loadingText =
  document.getElementById(
    "viewerLoading"
  );

const dimensionText =
  document.getElementById(
    "modelDimensions"
  );

const volumeText =
  document.getElementById(
    "modelVolume"
  );

const triangleText =
  document.getElementById(
    "triangleCount"
  );

const resetCameraBtn =
  document.getElementById(
    "resetCameraBtn"
  );

const wireframeBtn =
  document.getElementById(
    "wireframeBtn"
  );

const autoRotateBtn =
  document.getElementById(
    "autoRotateBtn"
  );

const darkModeBtn =
  document.getElementById(
    "darkModeBtn"
  );


/* =========================================
   SETTINGS
========================================= */

let autoRotate = false;

let wireframeEnabled = false;

let darkMode = true;


/* =========================================
   INIT
========================================= */

document.addEventListener(

  "DOMContentLoaded",

  () => {

    initializeViewer();

    initializeControls();
  }
);


/* =========================================
   INITIALIZE VIEWER
========================================= */

function initializeViewer() {

  if (!viewerContainer)
    return;

  /* =========================
     SCENE
  ========================= */

  scene = new THREE.Scene();

  scene.background =
    new THREE.Color(0x0b1120);


  /* =========================
     CAMERA
  ========================= */

  camera =
    new THREE.PerspectiveCamera(

      60,

      viewerContainer.clientWidth /
      viewerContainer.clientHeight,

      0.1,

      5000
    );

  camera.position.set(
    140,
    120,
    140
  );


  /* =========================
     RENDERER
  ========================= */

  renderer =
    new THREE.WebGLRenderer({

      antialias: true,

      alpha: true
    });

  renderer.setPixelRatio(
    window.devicePixelRatio
  );

  renderer.setSize(

    viewerContainer.clientWidth,

    viewerContainer.clientHeight
  );

  renderer.shadowMap.enabled =
    true;

  renderer.shadowMap.type =
    THREE.PCFSoftShadowMap;

  viewerContainer.appendChild(
    renderer.domElement
  );


  /* =========================
     CONTROLS
  ========================= */

  controls =
    new THREE.OrbitControls(

      camera,

      renderer.domElement
    );

  controls.enableDamping =
    true;

  controls.dampingFactor =
    0.05;

  controls.screenSpacePanning =
    false;

  controls.minDistance = 20;

  controls.maxDistance = 1500;


  /* =========================
     LIGHTS
  ========================= */

  addLights();


  /* =========================
     GRID
  ========================= */

  addGrid();


  /* =========================
     AXES
  ========================= */

  addAxes();


  /* =========================
     STL LOADER
  ========================= */

  loader =
    new THREE.STLLoader();


  /* =========================
     EVENTS
  ========================= */

  window.addEventListener(

    "resize",

    onWindowResize
  );


  /* =========================
     START RENDER LOOP
  ========================= */

  animate();
}


/* =========================================
   LIGHTING
========================================= */

function addLights() {

  const ambientLight =
    new THREE.AmbientLight(

      0xffffff,

      1.2
    );

  scene.add(ambientLight);


  const directionalLight =
    new THREE.DirectionalLight(

      0xffffff,

      1.5
    );

  directionalLight.position.set(
    120,
    200,
    100
  );

  directionalLight.castShadow =
    true;

  directionalLight.shadow.mapSize.width =
    2048;

  directionalLight.shadow.mapSize.height =
    2048;

  scene.add(directionalLight);


  const fillLight =
    new THREE.DirectionalLight(

      0x4f8cff,

      0.7
    );

  fillLight.position.set(
    -100,
    60,
    -80
  );

  scene.add(fillLight);
}


/* =========================================
   GRID
========================================= */

function addGrid() {

  const grid =
    new THREE.GridHelper(

      400,

      40,

      0x4f8cff,

      0x1f2937
    );

  grid.position.y = -0.01;

  scene.add(grid);
}


/* =========================================
   AXES
========================================= */

function addAxes() {

  const axes =
    new THREE.AxesHelper(80);

  scene.add(axes);
}


/* =========================================
   FILE INPUT
========================================= */

if (fileInput) {

  fileInput.addEventListener(

    "change",

    handleFileUpload
  );
}


/* =========================================
   HANDLE STL UPLOAD
========================================= */

function handleFileUpload(event) {

  const file =
    event.target.files[0];

  if (!file)
    return;

  if (
    !file.name
      .toLowerCase()
      .endsWith(".stl")
  ) {

    showToast(
      "Please upload an STL file",
      "error"
    );

    return;
  }

  showLoading(true);

  const reader =
    new FileReader();

  reader.onload = e => {

    loadSTLModel(
      e.target.result
    );
  };

  reader.readAsArrayBuffer(file);
}


/* =========================================
   LOAD STL MODEL
========================================= */

function loadSTLModel(arrayBuffer) {

  try {

    const geometry =
      loader.parse(arrayBuffer);

    geometry.computeVertexNormals();

    removeCurrentModel();

    const material =
      new THREE.MeshStandardMaterial({

        color: 0x4f8cff,

        metalness: 0.2,

        roughness: 0.45,

        wireframe:
          wireframeEnabled
      });

    const mesh =
      new THREE.Mesh(

        geometry,

        material
      );

    mesh.castShadow = true;

    mesh.receiveShadow = true;

    centerModel(mesh);

    scene.add(mesh);

    currentMesh = mesh;

    calculateModelStats(
      geometry
    );

    fitCameraToModel(mesh);

    showLoading(false);

    showToast(
      "STL loaded successfully"
    );

  } catch (error) {

    console.error(
      "STL Parse Error:",
      error
    );

    showLoading(false);

    showToast(
      "Failed to load STL",
      "error"
    );
  }
}


/* =========================================
   REMOVE CURRENT MODEL
========================================= */

function removeCurrentModel() {

  if (!currentMesh)
    return;

  scene.remove(currentMesh);

  currentMesh.geometry.dispose();

  currentMesh.material.dispose();

  currentMesh = null;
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
   FIT CAMERA
========================================= */

function fitCameraToModel(mesh) {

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

  let cameraZ =
    Math.abs(
      maxDim /
      Math.sin(fov / 2)
    );

  cameraZ *= 1.3;

  camera.position.set(
    cameraZ,
    cameraZ * 0.7,
    cameraZ
  );

  controls.target.copy(center);

  controls.update();
}


/* =========================================
   MODEL STATS
========================================= */

function calculateModelStats(
  geometry
) {

  geometry.computeBoundingBox();

  const box =
    geometry.boundingBox;

  const width =
    (box.max.x - box.min.x)
      .toFixed(2);

  const height =
    (box.max.y - box.min.y)
      .toFixed(2);

  const depth =
    (box.max.z - box.min.z)
      .toFixed(2);

  if (dimensionText) {

    dimensionText.innerText =

      `${width} × ${height} × ${depth} mm`;
  }

  const triangles =
    geometry.attributes.position
      .count / 3;

  if (triangleText) {

    triangleText.innerText =
      Math.floor(triangles);
  }

  const volumeEstimate =
    (
      width *
      height *
      depth /
      1000
    ).toFixed(2);

  if (volumeText) {

    volumeText.innerText =

      `${volumeEstimate} cm³`;
  }
}


/* =========================================
   VIEWER CONTROLS
========================================= */

function initializeControls() {

  if (resetCameraBtn) {

    resetCameraBtn.addEventListener(

      "click",

      () => {

        if (currentMesh) {

          fitCameraToModel(
            currentMesh
          );
        }
      }
    );
  }

  if (wireframeBtn) {

    wireframeBtn.addEventListener(

      "click",

      toggleWireframe
    );
  }

  if (autoRotateBtn) {

    autoRotateBtn.addEventListener(

      "click",

      toggleAutoRotate
    );
  }

  if (darkModeBtn) {

    darkModeBtn.addEventListener(

      "click",

      toggleDarkMode
    );
  }
}


/* =========================================
   WIREFRAME
========================================= */

function toggleWireframe() {

  wireframeEnabled =
    !wireframeEnabled;

  if (currentMesh) {

    currentMesh.material.wireframe =
      wireframeEnabled;
  }

  showToast(

    wireframeEnabled

      ? "Wireframe Enabled"

      : "Wireframe Disabled"
  );
}


/* =========================================
   AUTO ROTATE
========================================= */

function toggleAutoRotate() {

  autoRotate =
    !autoRotate;

  showToast(

    autoRotate

      ? "Auto Rotate Enabled"

      : "Auto Rotate Disabled"
  );
}


/* =========================================
   DARK MODE
========================================= */

function toggleDarkMode() {

  darkMode = !darkMode;

  scene.background =
    new THREE.Color(

      darkMode

        ? 0x0b1120

        : 0xf3f4f6
    );

  showToast(

    darkMode

      ? "Dark Mode Enabled"

      : "Light Mode Enabled"
  );
}


/* =========================================
   RESIZE
========================================= */

function onWindowResize() {

  if (
    !viewerContainer ||
    !camera ||
    !renderer
  ) return;

  camera.aspect =

    viewerContainer.clientWidth /

    viewerContainer.clientHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(

    viewerContainer.clientWidth,

    viewerContainer.clientHeight
  );
}


/* =========================================
   ANIMATION LOOP
========================================= */

function animate() {

  animationFrame =
    requestAnimationFrame(
      animate
    );

  if (
    autoRotate &&
    currentMesh
  ) {

    currentMesh.rotation.y +=
      0.005;
  }

  controls.update();

  renderer.render(
    scene,
    camera
  );
}


/* =========================================
   LOADING
========================================= */

function showLoading(show) {

  if (!loadingText)
    return;

  loadingText.style.display =

    show

      ? "flex"

      : "none";
}


/* =========================================
   TOAST
========================================= */

function showToast(

  message,

  type = "success"

) {

  const toast =
    document.createElement("div");

  toast.className =

    `admin-toast ${type}`;

  toast.innerText =
    message;

  document.body.appendChild(
    toast
  );

  setTimeout(() => {

    toast.classList.add(
      "show"
    );

  }, 50);

  setTimeout(() => {

    toast.classList.remove(
      "show"
    );

    setTimeout(() => {

      toast.remove();

    }, 300);

  }, 3000);
}


/* =========================================
   CLEANUP
========================================= */

window.addEventListener(

  "beforeunload",

  () => {

    cancelAnimationFrame(
      animationFrame
    );

    renderer.dispose();

    if (currentMesh) {

      currentMesh.geometry.dispose();

      currentMesh.material.dispose();
    }
  }
);