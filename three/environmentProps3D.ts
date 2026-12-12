import * as THREE from 'three';

export function buildNusantaraTreeGroup(scale = 1): THREE.Group {
  const tree = new THREE.Group();

  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#7c4a2d',
    roughness: 0.9,
    metalness: 0.0,
  });

  const foliageColors = ['#2f855a', '#38a169', '#48bb78'];
  const foliageMats = foliageColors.map(
    (c) =>
      new THREE.MeshStandardMaterial({
        color: c,
        roughness: 0.78,
        metalness: 0.0,
      })
  );

  // Root collar + tapered trunk (bottom-center pivot y = 0)
  const rootBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.42, 0.35, 10),
    trunkMat
  );
  rootBase.position.y = 0.175;
  rootBase.castShadow = true;
  rootBase.receiveShadow = true;
  tree.add(rootBase);

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.28, 1.85, 12),
    trunkMat
  );
  trunk.position.y = 1.1;
  trunk.castShadow = true;
  tree.add(trunk);

  // Multi-layered lush tropical canopy
  const crowns: { x: number; y: number; z: number; r: number; matIdx: number }[] = [
    { x: 0, y: 2.35, z: 0, r: 0.98, matIdx: 0 },
    { x: -0.62, y: 2.05, z: 0.35, r: 0.72, matIdx: 1 },
    { x: 0.65, y: 2.08, z: -0.25, r: 0.74, matIdx: 2 },
    { x: 0.1, y: 2.85, z: 0.1, r: 0.68, matIdx: 2 },
  ];

  crowns.forEach((c) => {
    const canopy = new THREE.Mesh(
      new THREE.IcosahedronGeometry(c.r, 1),
      foliageMats[c.matIdx]
    );
    canopy.position.set(c.x, c.y, c.z);
    canopy.castShadow = true;
    canopy.receiveShadow = true;
    tree.add(canopy);
  });

  tree.scale.setScalar(scale);
  return tree;
}

export function buildPendopoPavilion(scale = 1): THREE.Group {
  const pendopo = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.85,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: '#6b3e26',
    roughness: 0.68,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: '#b45309',
    roughness: 0.62,
    metalness: 0.05,
  });
  const trimGoldMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    roughness: 0.28,
    metalness: 0.78,
  });

  // Stone plinth
  const base = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.45, 4.4), stoneMat);
  base.position.y = 0.225;
  base.receiveShadow = true;
  base.castShadow = true;
  pendopo.add(base);

  // 4 carved wooden Soko Guru pillars
  const pillarPositions: [number, number][] = [
    [-2.1, -1.5],
    [2.1, -1.5],
    [-2.1, 1.5],
    [2.1, 1.5],
  ];
  pillarPositions.forEach(([px, pz]) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 2.2, 12), woodMat);
    pillar.position.set(px, 1.55, pz);
    pillar.castShadow = true;
    pendopo.add(pillar);
  });

  // Lower flared Joglo roof
  const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 1.3, 4), roofMat);
  lowerRoof.position.y = 3.2;
  lowerRoof.rotation.y = Math.PI / 4;
  lowerRoof.castShadow = true;
  pendopo.add(lowerRoof);

  // Upper steep Joglo crown
  const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(2.0, 1.6, 4), roofMat);
  upperRoof.position.y = 4.35;
  upperRoof.rotation.y = Math.PI / 4;
  upperRoof.castShadow = true;
  pendopo.add(upperRoof);

  // Finial ornament (Mustaka)
  const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), trimGoldMat);
  finial.position.y = 5.25;
  pendopo.add(finial);

  pendopo.scale.setScalar(scale);
  return pendopo;
}

export function buildFinishArch(): THREE.Group {
  const arch = new THREE.Group();

  const bambooMat = new THREE.MeshStandardMaterial({
    color: '#d97706',
    roughness: 0.58,
  });
  const bannerMat = new THREE.MeshStandardMaterial({
    color: '#f43f5e',
    roughness: 0.45,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#fbbf24',
    roughness: 0.25,
    metalness: 0.8,
  });

  // Left and right bamboo posts
  [-1.75, 1.75].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 2.8, 12), bambooMat);
    post.position.set(x, 1.4, 0);
    post.castShadow = true;
    arch.add(post);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), goldMat);
    cap.position.set(x, 2.85, 0);
    arch.add(cap);
  });

  // Top curved crossbar
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.42, 0.22), bannerMat);
  beam.position.set(0, 2.6, 0);
  beam.castShadow = true;
  arch.add(beam);

  // Golden star crest
  const starCrest = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), goldMat);
  starCrest.position.set(0, 3.08, 0);
  starCrest.castShadow = true;
  arch.add(starCrest);

  // Festive colorful pennant triangles across crossbar
  const pennantColors = ['#f59e0b', '#10b981', '#0ea5e9', '#a855f7', '#f59e0b'];
  pennantColors.forEach((col, i) => {
    const tri = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.34, 3),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
    );
    tri.position.set(-1.2 + i * 0.6, 2.22, 0.05);
    tri.rotation.x = Math.PI;
    arch.add(tri);
  });

  return arch;
}

export function buildCourtyardPebblesInstanced(count = 44): THREE.InstancedMesh {
  const geo = new THREE.DodecahedronGeometry(0.16, 0);
  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.88,
    metalness: 0.02,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.receiveShadow = true;
  mesh.castShadow = false;

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const palette = ['#94a3b8', '#a8a29e', '#cbd5e1', '#d6d3d1'];

  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (3.4 + ((i * 19) % 10) * 0.45);
    const z = 12 - ((i * 13) % 30);
    const s = 0.85 + ((i * 7) % 5) * 0.08;
    dummy.position.set(x, 0.05, z);
    dummy.rotation.set((i % 3) * 0.4, (i % 5) * 0.7, 0);
    dummy.scale.set(s * 1.2, s * 0.6, s);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    color.set(palette[i % palette.length]);
    mesh.setColorAt(i, color);
  }

  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();

  return mesh;
}
