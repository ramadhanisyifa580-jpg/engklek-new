import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CharacterConfig } from '../../types/game';
import { buildCharacter3D, Character3DRig } from '../../three/characterMesh3D';
import {
  afterSoftwareDraw,
  applyStudioEnvironment,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeObject3D,
  isWebGLAvailable,
} from '../../three/webglUtils';
import { AvatarSVG } from '../AvatarSVG';

interface Character3DViewerProps {
  config: CharacterConfig;
  playerName: string;
}

export const Character3DViewer: React.FC<Character3DViewerProps> = ({
  config,
  playerName,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLAvailable());
  const [contextLost, setContextLost] = useState(false);

  const configRef = useRef(config);
  configRef.current = config;

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rigRef = useRef<Character3DRig | null>(null);
  const maxAnisoRef = useRef<number>(4);

  // Swap character rig cleanly when customization changes without tearing down WebGL context
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (rigRef.current) {
      scene.remove(rigRef.current.group);
      rigRef.current.dispose();
    }
    const nextRig = buildCharacter3D(config, undefined, maxAnisoRef.current);
    nextRig.group.position.set(0, 0.14, 0);
    scene.add(nextRig.group);
    rigRef.current = nextRig;
  }, [config]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglReady) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = createStudioRenderer(isSoftwareGl);
    const maxAnisotropy = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
    maxAnisoRef.current = maxAnisotropy;

    const w = Math.max(240, container.clientWidth);
    const h = Math.max(240, container.clientHeight);
    renderer.setSize(w, h);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#e0f2fe');
    sceneRef.current = scene;

    const envTex = applyStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 40);
    camera.position.set(0, 1.45, 3.05);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 1.6;
    controls.minPolarAngle = Math.PI * 0.28;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.target.set(0, 0.85, 0);

    // Three-point Studio Lighting
    const hemi = new THREE.HemisphereLight('#e0f2fe', '#bbf7d0', 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fff8eb', 1.5);
    keyLight.position.set(3, 5, 4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -2;
      keyLight.shadow.camera.right = 2;
      keyLight.shadow.camera.top = 2.5;
      keyLight.shadow.camera.bottom = -1.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#bae6fd', 0.65);
    rimLight.position.set(-3, 3, -3);
    scene.add(rimLight);

    // Carved Nusantara Timber & Gold Trim Pedestal
    const pedestalWoodMat = new THREE.MeshStandardMaterial({
      color: '#b45309',
      roughness: 0.62,
      metalness: 0.05,
    });
    const pedestalTopMat = new THREE.MeshStandardMaterial({
      color: '#fde68a',
      roughness: 0.7,
      metalness: 0.02,
    });
    const brassTrimMat = new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      roughness: 0.25,
      metalness: 0.85,
    });

    const baseDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.94, 0.14, 32),
      pedestalWoodMat
    );
    baseDisc.position.y = 0.07;
    baseDisc.receiveShadow = true;
    scene.add(baseDisc);

    const topPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.78, 0.02, 32),
      pedestalTopMat
    );
    topPlate.position.y = 0.14;
    topPlate.receiveShadow = true;
    scene.add(topPlate);

    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.022, 10, 36),
      brassTrimMat
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 0.14;
    scene.add(rimRing);

    // Initial Character Rig
    const initialRig = buildCharacter3D(configRef.current, undefined, maxAnisotropy);
    initialRig.group.position.set(0, 0.14, 0);
    scene.add(initialRig.group);
    rigRef.current = initialRig;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      if (!container) return;
      const nw = Math.max(240, container.clientWidth);
      const nh = Math.max(240, container.clientHeight);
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

      const rig = rigRef.current;
      if (rig) {
        rig.bodyPivot.position.y = Math.sin(t * 2.4) * 0.025;
        rig.leftArmPivot.rotation.z = 0.22 + Math.sin(t * 2.4) * 0.08;
        rig.rightArmPivot.rotation.z = -0.22 - Math.sin(t * 2.4) * 0.08;
        rig.headGroup.rotation.y = Math.sin(t * 1.1) * 0.08;
      }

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
      if (rigRef.current) {
        rigRef.current.dispose();
        rigRef.current = null;
      }
      disposeObject3D(scene);
      envTex.dispose();
      sceneRef.current = null;
      renderer.dispose();
    };
  }, [webglReady]);

  if (!webglReady || contextLost) {
    return (
      <div className="w-full py-6 rounded-3xl bg-gradient-to-b from-sky-100 to-emerald-100 border-2 border-sky-200 flex flex-col items-center justify-center">
        <AvatarSVG config={config} size={190} mood="happy" />
        <div className="mt-2 font-display text-xl font-bold text-slate-800">{playerName}</div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[270px] sm:h-[290px] rounded-3xl overflow-hidden border-2 border-sky-200 bg-sky-100 select-none">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-xl bg-white/90 border border-sky-200 px-3 py-1 text-xs font-bold text-slate-700 whitespace-nowrap">
        {playerName} · Seret untuk putar 3D
      </div>
    </div>
  );
};
