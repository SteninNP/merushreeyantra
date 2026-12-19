import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const MATERIALS = {
  brass: {
    label: "Brass Meru",
    color: 0xc9a24a,
    metalness: 0.92,
    roughness: 0.28,
    emissive: 0x3a2208,
  },
  copper: {
    label: "Copper Meru",
    color: 0xc46a3a,
    metalness: 0.9,
    roughness: 0.3,
    emissive: 0x3a1408,
  },
  panchdhatu: {
    label: "Gold-plated Panchdhatu Meru",
    color: 0xe6c15a,
    metalness: 1,
    roughness: 0.18,
    emissive: 0x4a3008,
  },
  sphatik: {
    label: "Sphatik Meru",
    color: 0xe8f4ff,
    metalness: 0.05,
    roughness: 0.08,
    emissive: 0x88aacc,
    transmission: 0.72,
    transparent: true,
    opacity: 0.92,
  },
  silver: {
    label: "Silver Meru",
    color: 0xd9dee8,
    metalness: 1,
    roughness: 0.16,
    emissive: 0x222833,
  },
  chandan: {
    label: "Red Chandan Meru",
    color: 0x8a2a22,
    metalness: 0.12,
    roughness: 0.62,
    emissive: 0x2a0806,
  },
};

function makeMaterial(spec) {
  return new THREE.MeshPhysicalMaterial({
    color: spec.color,
    metalness: spec.metalness,
    roughness: spec.roughness,
    emissive: spec.emissive,
    emissiveIntensity: spec.transmission ? 0.18 : 0.08,
    clearcoat: spec.transmission ? 1 : 0.35,
    clearcoatRoughness: 0.2,
    transmission: spec.transmission || 0,
    transparent: Boolean(spec.transparent),
    opacity: spec.opacity ?? 1,
    thickness: spec.transmission ? 1.4 : 0,
    ior: spec.transmission ? 1.5 : 1.3,
  });
}

function drawSriYantraTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = "#3a1018";
  ctx.fillRect(0, 0, size, size);

  const gold = "#f0d48a";
  ctx.strokeStyle = gold;
  ctx.lineWidth = 6;

  ctx.strokeRect(70, 70, size - 140, size - 140);
  ctx.strokeRect(110, 110, size - 220, size - 220);

  const gate = 46;
  ctx.fillStyle = "#3a1018";
  ctx.fillRect(cx - gate, 58, gate * 2, 28);
  ctx.fillRect(cx - gate, size - 86, gate * 2, 28);
  ctx.fillRect(58, cy - gate, 28, gate * 2);
  ctx.fillRect(size - 86, cy - gate, 28, gate * 2);
  ctx.strokeStyle = gold;
  ctx.strokeRect(cx - gate, 58, gate * 2, 28);
  ctx.strokeRect(cx - gate, size - 86, gate * 2, 28);
  ctx.strokeRect(58, cy - gate, 28, gate * 2);
  ctx.strokeRect(size - 86, cy - gate, 28, gate * 2);

  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    const r = 340;
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * 250, cy + Math.sin(a) * 250, 70, 28, a, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * 175, cy + Math.sin(a) * 175, 54, 22, a, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 300, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 210, 0, Math.PI * 2);
  ctx.stroke();

  const triangles = [
    [0, -150, -130, 90, 130, 90],
    [0, -110, -100, 70, 100, 70],
    [0, 150, -130, -90, 130, -90],
    [0, 110, -100, -70, 100, -70],
    [-40, -80, 120, -20, 20, 120],
    [40, 80, -120, 20, -20, -120],
    [-90, 10, 70, -70, 80, 80],
    [90, -10, -70, 70, -80, -80],
    [0, -40, -36, 28, 36, 28],
  ];
  ctx.lineWidth = 4;
  triangles.forEach((t) => {
    ctx.beginPath();
    ctx.moveTo(cx + t[0], cy + t[1]);
    ctx.lineTo(cx + t[2], cy + t[3]);
    ctx.lineTo(cx + t[4], cy + t[5]);
    ctx.closePath();
    ctx.stroke();
  });

  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fillStyle = gold;
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createLotus(material) {
  const group = new THREE.Group();
  const petalGeo = new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI);
  for (let ring = 0; ring < 2; ring += 1) {
    const count = ring === 0 ? 8 : 12;
    const radius = ring === 0 ? 1.55 : 1.95;
    for (let i = 0; i < count; i += 1) {
      const petal = new THREE.Mesh(petalGeo, material);
      const a = (i / count) * Math.PI * 2 + ring * 0.2;
      petal.position.set(Math.cos(a) * radius, 0.08, Math.sin(a) * radius);
      petal.rotation.set(-1.15, a, 0);
      petal.scale.set(1.1, 0.35, 1.6);
      group.add(petal);
    }
  }
  return group;
}

export function createMeru(materialKey = "panchdhatu") {
  const spec = MATERIALS[materialKey] || MATERIALS.panchdhatu;
  const metal = makeMaterial(spec);
  const group = new THREE.Group();
  group.userData.materialKey = materialKey;
  let currentMetal = metal;

  const bhupura = new THREE.Mesh(
    new THREE.BoxGeometry(3.3, 0.12, 3.3),
    new THREE.MeshPhysicalMaterial({
      map: drawSriYantraTexture(),
      metalness: 0.35,
      roughness: 0.45,
    })
  );
  bhupura.position.y = 0.06;
  group.add(bhupura);

  const rim = new THREE.Mesh(new THREE.BoxGeometry(3.42, 0.08, 3.42), metal);
  rim.position.y = 0.02;
  group.add(rim);

  const tiers = 9;
  for (let i = 0; i < tiers; i += 1) {
    const t = i / (tiers - 1);
    const size = 2.35 * (1 - t * 0.78);
    const height = 0.16 + (1 - t) * 0.04;
    const y = 0.18 + i * 0.2;
    const tier = new THREE.Mesh(new THREE.BoxGeometry(size, height, size), metal);
    tier.position.y = y;
    tier.rotation.y = i * 0.04;
    group.add(tier);

    const lip = new THREE.Mesh(new THREE.BoxGeometry(size + 0.06, 0.03, size + 0.06), metal);
    lip.position.y = y + height / 2;
    group.add(lip);
  }

  const bindu = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 24, 24),
    new THREE.MeshPhysicalMaterial({
      color: 0xfff1c2,
      emissive: 0xffc857,
      emissiveIntensity: 1.4,
      metalness: 0.4,
      roughness: 0.15,
    })
  );
  bindu.position.y = 1.98;
  group.add(bindu);

  const lotusMat = new THREE.MeshPhysicalMaterial({
    color: spec.transmission ? 0xf7d6de : spec.color,
    metalness: spec.metalness * 0.7,
    roughness: 0.35,
    emissive: 0x4a1830,
    emissiveIntensity: 0.12,
  });
  const lotus = createLotus(lotusMat);
  lotus.position.y = 0.1;
  group.add(lotus);

  group.userData.applyMaterial = (key) => {
    const next = MATERIALS[key] || MATERIALS.panchdhatu;
    const nextMat = makeMaterial(next);
    group.traverse((child) => {
      if (child.isMesh && child.material === currentMetal) child.material = nextMat;
    });
    currentMetal.dispose();
    currentMetal = nextMat;
    group.userData.materialKey = key;
    lotus.children.forEach((petal) => {
      petal.material.color.set(next.transmission ? 0xf7d6de : next.color);
      petal.material.metalness = next.metalness * 0.7;
    });
  };

  return group;
}

function createParticles() {
  const count = 280;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = Math.random() * 6;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xf6e2a8,
    size: 0.035,
    transparent: true,
    opacity: 0.75,
  });
  return new THREE.Points(geo, mat);
}

export function mountHeroScene(canvas, initialMaterial = "panchdhatu") {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
  camera.position.set(4.6, 3.4, 5.8);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 4;
  controls.maxDistance = 9;
  controls.maxPolarAngle = Math.PI / 2.05;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.7;
  controls.target.set(0, 1, 0);

  scene.add(new THREE.AmbientLight(0xffe6c8, 0.7));
  const key = new THREE.DirectionalLight(0xffe1a8, 2.4);
  key.position.set(4, 7, 3);
  scene.add(key);
  const fill = new THREE.PointLight(0xff7aa2, 18, 16);
  fill.position.set(-3.5, 2.2, 2);
  scene.add(fill);
  const rim = new THREE.PointLight(0x7ad7d0, 12, 16);
  rim.position.set(2, 1.4, -3.5);
  scene.add(rim);
  const binduLight = new THREE.PointLight(0xffd27a, 8, 6);
  binduLight.position.set(0, 2.3, 0);
  scene.add(binduLight);

  const meru = createMeru(initialMaterial);
  meru.scale.setScalar(0.86);
  scene.add(meru);
  const particles = createParticles();
  scene.add(particles);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.4, 48),
    new THREE.MeshPhysicalMaterial({
      color: 0x3a1020,
      metalness: 0.4,
      roughness: 0.5,
      transparent: true,
      opacity: 0.55,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / Math.max(clientHeight, 1);
    camera.updateProjectionMatrix();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  let frame = 0;
  function tick() {
    frame = requestAnimationFrame(tick);
    const t = performance.now() * 0.001;
    particles.rotation.y = t * 0.04;
    binduLight.intensity = 7 + Math.sin(t * 2) * 1.6;
    meru.position.y = Math.sin(t * 0.8) * 0.04;
    controls.update();
    renderer.render(scene, camera);
  }
  tick();

  return {
    setMaterial(key) {
      meru.userData.applyMaterial(key);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.dispose();
    },
  };
}
