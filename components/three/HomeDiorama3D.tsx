import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CHALLENGE_TILES, GENERATED_IMAGES } from '../../data/challenges';
import { createDefaultCharacter } from '../../data/customization';
import { buildCharacter3D } from '../../three/characterMesh3D';
import {
  buildNusantaraTreeGroup,
  buildPendopoPavilion,
} from '../../three/environmentProps3D';
import {
  createCourtyardSandTexture,
  createGrassMeadowTexture,
  createTileFaceTexture,
} from '../../three/proceduralTextures';
import {
  afterSoftwareDraw,
  applyStudioEnvironment,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeObject3D,
  isWebGLAvailable,
} from '../../three/webglUtils';
import { ImageWithFallback } from '../Illustrations';

export const HomeDiorama3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLAvailable());
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglReady) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = createStudioRenderer(isSoftwareGl);
    const maxAnisotropy = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const w = Math.max(300, container.clientWidth);
    const h = Math.max(220, container.clientHeight);
    renderer.setSize(w, h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const sky = new THREE.Color('#bae6fd');
    scene.background = sky;
    scene.fog = new THREE.Fog(sky, 14, 34);

    const envTex = applyStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
    camera.position.set(5.4, 4.4, 7.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.65;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI / 2 - 0.1;
    controls.target.set(0, 0.8, 0);

    // Outdoor Sunlight + Hemisphere Fill
    const hemi = new THREE.HemisphereLight('#e0f2fe', '#6b8e4e', 0.8);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff3d6', 1.45);
    sun.position.set(7, 11, 8);
    if (!isSoftwareGl) {
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.left = -8;
      sun.shadow.camera.right = 8;
      sun.shadow.camera.top = 8;
      sun.shadow.camera.bottom = -8;
      sun.shadow.bias = -0.0005;
      sun.shadow.normalBias = 0.02;
    }
    scene.add(sun);

    // Sunlit Meadow + Courtyard Pad
    const grassTex = createGrassMeadowTexture(maxAnisotropy);
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const sandTex = createCourtyardSandTexture(maxAnisotropy);
    const pathPad = new THREE.Mesh(
      new THREE.CylinderGeometry(3.5, 3.6, 0.06, 32),
      new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.88 })
    );
    pathPad.position.set(0, 0.03, 0.2);
    pathPad.receiveShadow = true;
    scene.add(pathPad);

    // Mini Engklek Tiles (Tiles 1..7)
    const dioramaSlots: { tileNum: number; x: number; z: number }[] = [
      { tileNum: 1, x: 0, z: 2.3 },
      { tileNum: 2, x: 0, z: 1.05 },
      { tileNum: 3, x: -0.72, z: -0.2 },
      { tileNum: 4, x: 0.72, z: -0.2 },
      { tileNum: 5, x: 0, z: -1.45 },
      { tileNum: 6, x: -0.72, z: -2.7 },
      { tileNum: 7, x: 0.72, z: -2.7 },
    ];

    const tileGeo = new THREE.BoxGeometry(1.22, 0.14, 1.02);
    dioramaSlots.forEach((slot) => {
      const meta = CHALLENGE_TILES[slot.tileNum - 1];
      const base = new THREE.Mesh(
        tileGeo,
        new THREE.MeshStandardMaterial({ color: meta.colorBorder, roughness: 0.6 })
      );
      base.position.set(slot.x, 0.09, slot.z);
      base.castShadow = true;
      base.receiveShadow = true;
      scene.add(base);

      const faceTex = createTileFaceTexture(
        meta.tileNumber,
        meta.shortLabel,
        meta.colorBg,
        meta.colorBorder,
        meta.colorText,
        false,
        maxAnisotropy
      );
      const decal = new THREE.Mesh(
        new THREE.PlaneGeometry(1.12, 0.92),
        new THREE.MeshStandardMaterial({
          map: faceTex,
          roughness: 0.65,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
        })
      );
      decal.rotation.x = -Math.PI / 2;
      decal.position.set(slot.x, 0.163, slot.z);
      decal.receiveShadow = true;
      scene.add(decal);
    });

    // Background Nusantara Pendopo & Tropical Trees
    const pendopo = buildPendopoPavilion(0.75);
    pendopo.position.set(-1.6, 0, -6.4);
    scene.add(pendopo);

    const tree1 = buildNusantaraTreeGroup(0.95);
    tree1.position.set(-4.2, 0, -1.6);
    const tree2 = buildNusantaraTreeGroup(1.05);
    tree2.position.set(4.1, 0, -2.5);
    const tree3 = buildNusantaraTreeGroup(0.85);
    tree3.position.set(3.8, 0, 2.2);
    scene.add(tree1, tree2, tree3);

    // Two Joyful 3D Children Playing Engklek
    const childA = buildCharacter3D(createDefaultCharacter(0), '#F43F5E', maxAnisotropy);
    childA.group.position.set(0, 0.16, 1.05);
    childA.group.rotation.y = Math.PI;
    scene.add(childA.group);

    const childB = buildCharacter3D(createDefaultCharacter(1), '#0EA5E9', maxAnisotropy);
    childB.group.position.set(-0.72, 0.16, -0.2);
    childB.group.rotation.y = Math.PI * 0.85;
    scene.add(childB.group);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      if (!container) return;
      const nw = Math.max(300, container.clientWidth);
      const nh = Math.max(220, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let timerId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      clock.getDelta();
      const t = clock.elapsedTime;

      // Playful alternating engklek hops
      const hopA = Math.max(0, Math.sin(t * 3.1));
      childA.bodyPivot.position.y = hopA * 0.42;
      childA.leftArmPivot.rotation.z = 0.25 + hopA * 0.9;
      childA.rightArmPivot.rotation.z = -0.25 - hopA * 0.9;
      childA.leftLegPivot.rotation.x = -hopA * 0.45;

      const hopB = Math.max(0, Math.sin(t * 3.1 + Math.PI));
      childB.bodyPivot.position.y = hopB * 0.36;
      childB.leftArmPivot.rotation.z = 0.2 + hopB * 0.75;
      childB.rightArmPivot.rotation.z = -0.2 - hopB * 0.75;
      childB.rightLegPivot.rotation.x = -hopB * 0.4;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterSoftwareDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      ro.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      childA.dispose();
      childB.dispose();
      disposeObject3D(scene);
      envTex.dispose();
      renderer.dispose();
    };
  }, [webglReady]);

  if (!webglReady || contextLost) {
    return (
      <ImageWithFallback
        src={GENERATED_IMAGES.hero}
        alt="Anak-anak Indonesia ceria bermain engklek di halaman desa Nusantara"
        fallbackTitle="Anak-anak Bermain Engklek"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="relative w-full h-full cursor-grab active:cursor-grabbing select-none">
      <div ref={mountRef} className="w-full h-full" />
      <div className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-xl bg-white/90 border border-amber-300 px-2.5 py-1 text-[11px] font-bold text-slate-800">
        Diorama 3D · Seret untuk Putar
      </div>
    </div>
  );
};
