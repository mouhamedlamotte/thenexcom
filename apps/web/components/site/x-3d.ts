import type * as Three from "three";

/*
 * Le x du logo en 3D : la géométrie, la matière vernie et le studio de lumière.
 * Partagé par le héros (hero-scene.tsx) et l'appel final (x-next.tsx) pour que les deux x
 * soient exactement la même pièce.
 */

const POLY = [
  [220, 220],
  [343.2, 220],
  [516.8, 500],
  [343.2, 780],
  [220, 780],
  [393.6, 500],
] as const;

export function monterX(THREE: typeof Three, renderer: Three.WebGLRenderer, scene: Three.Scene) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.NoToneMapping;

  /* studio : des boîtes à lumière pour les reflets du vernis */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x121a4a).convertSRGBToLinear();
  const boites: [number, number, number, number, number, number, number][] = [
    [9, 2.2, -3, 6, 4, 0xffffff, 1.5],
    [2, 8, 7, 0.5, 2, 0xf2604a, 0.7],
    [3, 7, 6, 0, -5, 0xa9b8ff, 1.1],
    [10, 1.2, 0, -6, 1, 0x1f2a6b, 1.1],
    [3, 1, -4, 4, -5, 0xffe7a3, 0.6],
  ];
  for (const [w, h, x, y, z, c, f] of boites) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(c).convertSRGBToLinear().multiplyScalar(f), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    studio.add(m);
  }
  scene.environment = pmrem.fromScene(studio, 0.03).texture;
  const cle = new THREE.DirectionalLight(0xfff1ea, 0.8);
  cle.position.set(-3, 5, 6);
  scene.add(cle);
  const contre = new THREE.DirectionalLight(0xa9b8ff, 0.65);
  contre.position.set(5, 1, -6);
  scene.add(contre);
  scene.add(new THREE.AmbientLight(0xf2604a, 0.16));
  const suiveuse = new THREE.PointLight(0xffe7d9, 0.45, 22, 2);
  suiveuse.position.set(0, 0, 5);
  scene.add(suiveuse);

  /* les chevrons, repris tels quels du logo : 560 unités → 4 unités 3D */
  const S = 1 / 140;
  const matiere = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xf2604a).convertSRGBToLinear(),
    emissive: new THREE.Color(0xf2604a).convertSRGBToLinear().multiplyScalar(0.14),
    roughness: 0.3,
    metalness: 0,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.7,
  });
  const geometrie = (miroir: boolean) => {
    const pts = POLY.map(([px, py]) => {
      const x = (px - 500) * S;
      return [miroir ? -x : x, -(py - 500) * S] as const;
    });
    const cx = pts.reduce((acc, p) => acc + p[0], 0) / pts.length;
    const f = new THREE.Shape();
    pts.forEach((p, i) => (i ? f.lineTo(p[0] - cx, p[1]) : f.moveTo(p[0] - cx, p[1])));
    f.closePath();
    const geo = new THREE.ExtrudeGeometry(f, {
      depth: 0.6,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 8,
      curveSegments: 1,
    });
    geo.translate(0, 0, -0.3);
    return { geo, cx };
  };
  const gG = geometrie(false);
  const gD = geometrie(true);
  const cg = new THREE.Mesh(gG.geo, matiere);
  const cd = new THREE.Mesh(gD.geo, matiere);
  const logo = new THREE.Group();
  logo.add(cg, cd);
  scene.add(logo);

  return { logo, cg, cd, cle, suiveuse, matiere, gG, gD };
}
