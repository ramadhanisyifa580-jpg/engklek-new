import * as THREE from 'three';
import { OUTFIT_COLORS } from '../data/customization';
import { CharacterConfig } from '../types/game';
import {
  createBatikFabricTexture,
  createContactShadowTexture,
} from './proceduralTextures';
import { disposeObject3D } from './webglUtils';

export interface Character3DRig {
  group: THREE.Group;
  bodyPivot: THREE.Group;
  headGroup: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  markerRing: THREE.Mesh;
  dispose: () => void;
}

export function buildCharacter3D(
  config: CharacterConfig,
  markerColor?: string,
  maxAnisotropy = 4
): Character3DRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const colorOpt =
    OUTFIT_COLORS.find((c) => c.id === config.outfitColorId) ?? OUTFIT_COLORS[0];

  // Calibrated PBR materials with distinct roughness/metalness contrast
  const skinMat = new THREE.MeshStandardMaterial({
    color: config.skinTone,
    roughness: 0.62,
    metalness: 0.0,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#1e1b18',
    roughness: 0.72,
    metalness: 0.05,
  });

  const outfitPrimaryMat = new THREE.MeshStandardMaterial({
    color: colorOpt.primary,
    roughness: 0.82,
    metalness: 0.02,
  });

  const outfitSecondaryMat = new THREE.MeshStandardMaterial({
    color: colorOpt.secondary,
    roughness: 0.78,
    metalness: 0.02,
  });

  const batikTexture = createBatikFabricTexture(
    colorOpt.primary,
    colorOpt.secondary,
    colorOpt.accent,
    maxAnisotropy
  );
  const batikMat = new THREE.MeshStandardMaterial({
    map: batikTexture,
    roughness: 0.85,
    metalness: 0.0,
  });

  const pantsMat = new THREE.MeshStandardMaterial({
    color: config.outfit === 'sehari_hari' ? '#334155' : '#3f2e21',
    roughness: 0.86,
    metalness: 0.0,
  });

  const shoeMat = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    roughness: 0.38,
    metalness: 0.05,
  });

  const soleMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    roughness: 0.55,
    metalness: 0.0,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    roughness: 0.22,
    metalness: 0.85,
  });

  // Ground contact shadow (bottom-center pivot y = 0)
  const contactTex = createContactShadowTexture();
  const contactMat = new THREE.MeshBasicMaterial({
    map: contactTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.75,
  });
  const contactPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), contactMat);
  contactPlane.rotation.x = -Math.PI / 2;
  contactPlane.position.y = 0.015;
  root.add(contactPlane);

  // Colored player marker ring flush on ground
  const ringMat = new THREE.MeshStandardMaterial({
    color: markerColor || colorOpt.primary,
    roughness: 0.35,
    metalness: 0.2,
  });
  const markerRing = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.45, 28), ringMat);
  markerRing.rotation.x = -Math.PI / 2;
  markerRing.position.y = 0.022;
  markerRing.visible = Boolean(markerColor);
  root.add(markerRing);

  // 1. Legs & Shoes (hip pivot at y = 0.44)
  const buildLeg = (side: -1 | 1): THREE.Group => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.12, 0.44, 0);

    const legMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.068, 0.32, 14),
      config.outfit === 'kebaya' ? batikMat : pantsMat
    );
    legMesh.position.y = -0.18;
    legMesh.castShadow = true;
    legPivot.add(legMesh);

    // Shoe upper + white sole sitting at y = 0
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.085, 0.22), shoeMat);
    shoe.position.set(0, -0.37, 0.03);
    shoe.castShadow = true;
    legPivot.add(shoe);

    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.148, 0.03, 0.23), soleMat);
    sole.position.set(0, -0.425, 0.03);
    legPivot.add(sole);

    return legPivot;
  };

  const leftLegPivot = buildLeg(-1);
  const rightLegPivot = buildLeg(1);
  bodyPivot.add(leftLegPivot, rightLegPivot);

  // 2. Torso & Outfit Silhouette (y = 0.44 to 0.94)
  const torsoMat =
    config.outfit === 'batik' ? batikMat : outfitPrimaryMat;

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.23, 0.48, 18),
    torsoMat
  );
  torso.position.y = 0.69;
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyPivot.add(torso);

  // Outfit-specific secondary read & accent details
  if (config.outfit === 'kebaya') {
    // Traditional kebaya jarik wrap skirt + center brocade panel
    const skirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.27, 0.34, 18),
      batikMat
    );
    skirt.position.y = 0.36;
    skirt.castShadow = true;
    bodyPivot.add(skirt);

    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.36, 0.04),
      outfitSecondaryMat
    );
    panel.position.set(0, 0.68, 0.2);
    bodyPivot.add(panel);

    // Gold brooch (kutu baru)
    const brooch = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), brassMat);
    brooch.position.set(0, 0.76, 0.22);
    bodyPivot.add(brooch);
  } else if (config.outfit === 'beskap') {
    // Kain samping batik sash around waist + brass buttons
    const sash = new THREE.Mesh(
      new THREE.CylinderGeometry(0.236, 0.246, 0.22, 18),
      batikMat
    );
    sash.position.y = 0.48;
    sash.castShadow = true;
    bodyPivot.add(sash);

    for (let b = 0; b < 3; b++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), brassMat);
      btn.position.set(0, 0.62 + b * 0.09, 0.215);
      bodyPivot.add(btn);
    }
  } else if (config.outfit === 'batik') {
    // Collar trim
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.032, 10, 18),
      outfitSecondaryMat
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.92;
    bodyPivot.add(collar);
  } else {
    // Sehari-hari sporty chest stripe
    const stripe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.205, 0.214, 0.11, 18),
      outfitSecondaryMat
    );
    stripe.position.y = 0.72;
    bodyPivot.add(stripe);
  }

  // 3. Arms (pivoted at shoulders y = 0.87)
  const buildArm = (side: -1 | 1): THREE.Group => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.25, 0.87, 0);

    const sleeve = new THREE.Mesh(
      new THREE.SphereGeometry(0.082, 12, 12),
      torsoMat
    );
    armPivot.add(sleeve);

    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.05, 0.26, 12),
      config.outfit === 'kebaya' || config.outfit === 'beskap' ? torsoMat : skinMat
    );
    arm.position.y = -0.15;
    arm.castShadow = true;
    armPivot.add(arm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), skinMat);
    hand.position.y = -0.29;
    hand.castShadow = true;
    armPivot.add(hand);

    return armPivot;
  };

  const leftArmPivot = buildArm(-1);
  const rightArmPivot = buildArm(1);
  leftArmPivot.rotation.z = 0.18;
  rightArmPivot.rotation.z = -0.18;
  bodyPivot.add(leftArmPivot, rightArmPivot);

  // 4. Head, Face, Hair & Accessories (neck at y = 0.96)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.18, 0);
  bodyPivot.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.12, 12), skinMat);
  neck.position.y = -0.22;
  headGroup.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 24), skinMat);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.06, 12, 12);
  const leftEar = new THREE.Mesh(earGeo, skinMat);
  leftEar.position.set(-0.265, -0.02, 0);
  const rightEar = new THREE.Mesh(earGeo, skinMat);
  rightEar.position.set(0.265, -0.02, 0);
  headGroup.add(leftEar, rightEar);

  // Expressive Eyes & Catchlights
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.15 });
  const cheekMat = new THREE.MeshStandardMaterial({
    color: '#fb7185',
    roughness: 0.75,
    transparent: true,
    opacity: 0.55,
  });

  [-1, 1].forEach((side) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.044, 12, 12), eyeWhiteMat);
    sclera.position.set(side * 0.095, 0.03, 0.24);
    sclera.scale.set(1, 1.15, 0.6);
    headGroup.add(sclera);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), pupilMat);
    pupil.position.set(side * 0.095, 0.03, 0.258);
    headGroup.add(pupil);

    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), cheekMat);
    cheek.position.set(side * 0.155, -0.045, 0.22);
    cheek.scale.set(1.2, 0.75, 0.5);
    headGroup.add(cheek);
  });

  // Cheerful Smile
  const smileMat = new THREE.MeshStandardMaterial({ color: '#9f1239', roughness: 0.5 });
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.065, 0.015, 8, 16, Math.PI),
    smileMat
  );
  smile.position.set(0, -0.055, 0.252);
  smile.rotation.z = Math.PI;
  headGroup.add(smile);

  // Hair Base Cap
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.282, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairCap.rotation.x = -0.22;
  hairCap.castShadow = true;
  headGroup.add(hairCap);

  // Hair Style Variations
  if (config.base === 'girl_braids') {
    [-1, 1].forEach((side) => {
      for (let seg = 0; seg < 3; seg++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(0.068 - seg * 0.01, 12, 12),
          hairMat
        );
        puff.position.set(side * (0.27 + seg * 0.02), -0.05 - seg * 0.1, -0.06);
        puff.castShadow = true;
        headGroup.add(puff);
      }
      const tie = new THREE.Mesh(
        new THREE.TorusGeometry(0.055, 0.018, 8, 14),
        outfitPrimaryMat
      );
      tie.position.set(side * 0.26, -0.01, -0.06);
      tie.rotation.y = Math.PI / 2;
      headGroup.add(tie);
    });
  } else if (config.base === 'girl_bob') {
    [-1, 1].forEach((side) => {
      const sideBob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), hairMat);
      sideBob.position.set(side * 0.21, -0.05, -0.04);
      sideBob.scale.set(0.75, 1.35, 1.0);
      headGroup.add(sideBob);
    });
    const backBob = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 14), hairMat);
    backBob.position.set(0, -0.06, -0.14);
    headGroup.add(backBob);
  } else if (config.base === 'boy_curly') {
    const curlOffsets: [number, number, number][] = [
      [0, 0.28, 0.08],
      [-0.14, 0.25, 0.12],
      [0.14, 0.25, 0.12],
      [-0.18, 0.2, -0.02],
      [0.18, 0.2, -0.02],
      [0, 0.26, -0.1],
    ];
    curlOffsets.forEach(([x, y, z]) => {
      const curl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), hairMat);
      curl.position.set(x, y, z);
      headGroup.add(curl);
    });
  } else {
    // boy_neat swept front bang
    const bang = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.075, 0.12), hairMat);
    bang.position.set(0.04, 0.2, 0.2);
    bang.rotation.z = -0.12;
    headGroup.add(bang);
  }

  // 5. Accessories
  if (config.accessory === 'peci') {
    const peciMat = new THREE.MeshStandardMaterial({
      color: '#111827',
      roughness: 0.9,
      metalness: 0.05,
    });
    const peci = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.16, 20), peciMat);
    peci.position.set(0, 0.29, -0.01);
    peci.rotation.x = -0.1;
    peci.castShadow = true;
    headGroup.add(peci);
  } else if (config.accessory === 'blangkon') {
    const blangkonMat = new THREE.MeshStandardMaterial({
      color: '#92400e',
      roughness: 0.78,
      metalness: 0.05,
    });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.055, 10, 22), blangkonMat);
    band.rotation.x = Math.PI / 2 - 0.12;
    band.position.set(0, 0.22, -0.01);
    headGroup.add(band);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45),
      blangkonMat
    );
    crown.position.set(0, 0.16, -0.01);
    headGroup.add(crown);

    // Mondolan rear knot
    const mondolan = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), blangkonMat);
    mondolan.position.set(0, 0.18, -0.27);
    headGroup.add(mondolan);
  } else if (config.accessory === 'bando') {
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.285, 0.025, 10, 24, Math.PI),
      outfitPrimaryMat
    );
    band.position.set(0, 0.06, 0.02);
    headGroup.add(band);

    const flowerGroup = new THREE.Group();
    flowerGroup.position.set(0.22, 0.23, 0.1);
    const petalMat = new THREE.MeshStandardMaterial({ color: '#f43f5e', roughness: 0.45 });
    for (let p = 0; p < 5; p++) {
      const angle = (p * Math.PI * 2) / 5;
      const petal = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), petalMat);
      petal.position.set(Math.cos(angle) * 0.045, Math.sin(angle) * 0.045, 0);
      flowerGroup.add(petal);
    }
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), brassMat);
    center.position.z = 0.02;
    flowerGroup.add(center);
    headGroup.add(flowerGroup);
  } else if (config.accessory === 'topi') {
    const hatMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.72 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.4, 0.035, 24), hatMat);
    brim.position.set(0, 0.24, 0.01);
    brim.rotation.x = -0.08;
    headGroup.add(brim);

    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.15, 20), hatMat);
    dome.position.set(0, 0.31, 0);
    dome.rotation.x = -0.08;
    headGroup.add(dome);
  } else if (config.accessory === 'kacamata') {
    const glassFrameMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.25,
      metalness: 0.85,
    });
    [-1, 1].forEach((side) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.011, 8, 18), glassFrameMat);
      rim.position.set(side * 0.095, 0.03, 0.275);
      headGroup.add(rim);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.014, 0.014), glassFrameMat);
    bridge.position.set(0, 0.035, 0.278);
    headGroup.add(bridge);
  }

  return {
    group: root,
    bodyPivot,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    markerRing,
    dispose: () => disposeObject3D(root),
  };
}
