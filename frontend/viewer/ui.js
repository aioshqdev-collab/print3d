export function updateDimensions(data) {

  document.getElementById(
    'widthValue'
  ).textContent =
    `${data.width} mm`;

  document.getElementById(
    'heightValue'
  ).textContent =
    `${data.height} mm`;

  document.getElementById(
    'depthValue'
  ).textContent =
    `${data.depth} mm`;

  document.getElementById(
    'triangleValue'
  ).textContent =
    data.triangles;
}

export function showLoading() {

  document.getElementById(
    'loading'
  ).style.display = 'block';
}

export function hideLoading() {

  document.getElementById(
    'loading'
  ).style.display = 'none';
}

