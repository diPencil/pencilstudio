import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// Adapted from PagerDuty section 03 on 21st.dev.
type Panel = {
  z: number;
  rough: number;
  drift: [number, number];
  entry: [number, number, number];
  left?: boolean;
  clear?: boolean;
  deep?: boolean;
} & ({ rect: number[] } | { sphere: true } | { tube: true } | { elbow: true });

// Editable geometry, expressed in the artwork's 1920 × 1080 coordinate system.
const panels: Panel[] = [
  {
    rect: [-80, -80, 770, 342, 110],
    z: -2.2,
    left: true,
    rough: 0.55,
    drift: [-20, -90],
    entry: [-700, -300, -8],
  },
  {
    rect: [70, 352, 450, 900, 118],
    z: -1.4,
    left: true,
    rough: 0.3,
    drift: [20, -60],
    entry: [-800, 200, 6],
  },
  {
    rect: [285, 362, 235, 890, 98],
    z: -0.8,
    left: true,
    rough: 0.18,
    clear: true,
    drift: [30, -70],
    entry: [-600, 300, 4],
  },
  {
    tube: true,
    z: 0.2,
    left: true,
    rough: 0.05,
    clear: true,
    drift: [0, -180],
    entry: [-400, 600, 6],
  },
  { elbow: true, z: 0, rough: 0.12, drift: [40, -150], entry: [900, -500, 10] },
  {
    rect: [820, 475, 1300, 230, 115],
    z: -0.9,
    rough: 0.2,
    deep: true,
    drift: [-60, -70],
    entry: [1100, 100, -6],
  },
  {
    sphere: true,
    z: -2.6,
    rough: 0.15,
    drift: [10, -120],
    entry: [400, -500, 0],
  },
];
function roundedPanel([x, y, w, h, r]: number[]) {
  const shape = new THREE.Shape();
  x /= 100;
  y = -y / 100;
  w /= 100;
  h /= 100;
  r /= 100;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y - r);
  shape.lineTo(x + w, y - h + r);
  shape.quadraticCurveTo(x + w, y - h, x + w - r, y - h);
  shape.lineTo(x + r, y - h);
  shape.quadraticCurveTo(x, y - h, x, y - h + r);
  shape.lineTo(x, y - r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}
function geometry(p: Panel) {
  if ("sphere" in p) return new THREE.SphereGeometry(2.5, 56, 32);
  if ("tube" in p) {
    const points = [
      [-120, 310],
      [300, 310],
      [440, 318],
      [530, 370],
      [556, 470],
      [566, 700],
      [575, 1250],
    ].map(([x, y]) => new THREE.Vector3(x / 100, -y / 100, 0));
    return new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(points),
      100,
      0.3,
      20,
      false,
    );
  }
  let shape;
  if ("elbow" in p) {
    shape = new THREE.Shape();
    shape.moveTo(7.05, 0.8);
    shape.lineTo(10.1, 0.8);
    shape.lineTo(10.1, -2.25);
    shape.bezierCurveTo(10.1, -3.35, 10.75, -4.05, 11.9, -4.05);
    shape.lineTo(20, -4.05);
    shape.lineTo(20, -5.05);
    shape.lineTo(11, -5.05);
    shape.bezierCurveTo(8.7, -5.05, 7.52, -4.2, 7.4, -2.5);
    shape.closePath();
  } else shape = roundedPanel(p.rect);
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.35,
    bevelEnabled: true,
    bevelThickness: 0.28,
    bevelSize: 0.24,
    bevelSegments: 10,
    curveSegments: 48,
  });
}
export function mountGlass(el: HTMLDivElement) {
  const backdrop = document.createElement("canvas");
  backdrop.width = 1920;
  backdrop.height = 1080;
  const ctx = backdrop.getContext("2d");
  if (!ctx) return;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    antialias: true,
    alpha: false,
  });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    antialias: true,
  });
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, el.clientWidth < 800 ? 1.25 : 1.5),
  );
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new THREE.Scene(),
    pmrem = new THREE.PMREMGenerator(renderer),
    room = new RoomEnvironment(),
    env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.25;
  room.dispose();
  pmrem.dispose();
  ctx.fillStyle = "#02091e";
  ctx.fillRect(0, 0, 1920, 1080);
  const glows: [number, number, number, string][] = [
    [300, 80, 1000, "rgba(32,100,255,.95)"],
    [220, 950, 900, "rgba(25,91,245,.9)"],
    [1700, 980, 850, "rgba(14,61,198,.85)"],
    [1500, 250, 800, "rgba(20,84,219,.7)"],
    [960, 560, 520, "rgba(0,0,0,.7)"],
  ];
  glows.forEach(([x, y, r, color]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1920, 1080);
  });
  const texture = new THREE.CanvasTexture(backdrop);
  texture.colorSpace = THREE.SRGBColorSpace;
  scene.background = texture;
  const sun = new THREE.DirectionalLight(0xd5eaff, 1.4);
  sun.position.set(-4, 6, 8);
  scene.add(sun, new THREE.AmbientLight(0x1746ab, 0.6));
  const movingLight = new THREE.PointLight(0x78cbff, 50, 9, 1.6);
  scene.add(movingLight);
  const objects = panels.map((p) => {
    const material = new THREE.MeshPhysicalMaterial({
      color: p.clear ? 0x659fff : p.deep ? 0x092891 : 0x154ecb,
      roughness: p.rough,
      transparent: true,
      opacity: p.clear ? 0.1 : p.deep ? 0.7 : 0.55,
      depthWrite: false,
      ior: 1.45,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
      specularIntensity: 1,
    });
    const mesh = new THREE.Mesh(geometry(p), material);
    const home = new THREE.Vector3(
      "sphere" in p ? 17 : p.left ? 0.9 : 0,
      "sphere" in p ? -0.4 : p.left ? -1.1 : 0,
      p.z,
    );
    mesh.renderOrder = Math.round((p.z + 10) * 10);
    scene.add(mesh);
    return { mesh, home, p };
  });
  const camera = new THREE.OrthographicCamera(0, 19.2, 0, -10.8, 0.1, 50);
  camera.position.z = 10;
  const resize = () => {
    const w = el.clientWidth,
      h = el.clientHeight;
    renderer.setSize(w, h);
    if (!w || !h) return;
    const ratio = Math.max(w / h, 1.16);
    const cw = ratio > 16 / 9 ? 19.2 : 10.8 * ratio,
      ch = ratio > 16 / 9 ? 19.2 / ratio : 10.8;
    camera.left = 9.6 - cw / 2;
    camera.right = 9.6 + cw / 2;
    camera.top = -5.4 + ch / 2;
    camera.bottom = -5.4 - ch / 2;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(el);

  let raf = 0;
  let start: number | undefined;
  function frame(now: number) {
    if (start === undefined) start = now;
    const time = (now - start) / 1000;
    const bounds = el.getBoundingClientRect();
    const scroll = THREE.MathUtils.clamp(
      -bounds.top / (bounds.height * 0.5),
      0,
      1,
    );
    objects.forEach(({ mesh, home, p }, i) => {
      const phase = Math.max(0, (time - 0.05 - i * 0.06) / 1.6);
      const entry = phase >= 1 ? 0 : Math.pow(2, -10 * phase);
      mesh.position.set(
        home.x +
          p.entry[0] * 0.0022 * entry +
          (p.drift[0] / 100) * scroll +
          0.1 * Math.sin(0.6 * time + i),
        home.y -
          p.entry[1] * 0.0022 * entry -
          (p.drift[1] / 100) * scroll +
          0.16 * Math.sin(0.8 * time + i),
        home.z,
      );
      mesh.rotation.z = THREE.MathUtils.degToRad(p.entry[2] * 0.22) * entry;
      mesh.scale.setScalar(1 - 0.033 * entry);
    });
    const a = (time / 18 + 0.15 * scroll) * Math.PI * 2;
    movingLight.position.set(
      9.6 + 8.5 * Math.cos(a),
      -5.4 + 3.8 * Math.sin(2 * a),
      2.4,
    );
    renderer.render(scene, camera);
    if (!canvas.parentNode) el.appendChild(canvas);
    raf = requestAnimationFrame(frame);
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting) raf = requestAnimationFrame(frame);
  });
  observer.observe(el);
  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    ro.disconnect();
    objects.forEach(({ mesh }) => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    texture.dispose();
    env.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
